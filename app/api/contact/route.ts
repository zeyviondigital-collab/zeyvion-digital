import { NextResponse } from "next/server";
import nodemailer, { type SendMailOptions } from "nodemailer";

const TEAM_EMAIL = "osama@zeyviondigital.com";
const HUBSPOT = "https://api.hubapi.com/crm/v3/objects/contacts";
const ATTRIBUTION_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ad_click", "referrer", "landing_page"];

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** One line of plain text, trimmed to a safe length. */
const line = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim().slice(0, max) : "";

// A light brake on repeat submissions. It is per server instance, so it does not replace a firewall rule.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < 600_000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 6;
}

function hubspot(path: string, token: string, body: unknown) {
  return fetch(HUBSPOT + path, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
}

/** Saves the contact. Returns whether it was saved and whether it is known to be new. */
async function saveToHubSpot(token: string, email: string, core: Record<string, string>, details: Record<string, string>) {
  try {
    let isNew = false;
    const search = await hubspot("/search", token, {
      filterGroups: [{ filters: [{ propertyName: "email", operator: "EQ", value: email }] }],
      properties: ["email"],
      limit: 1,
    });
    if (search.ok) isNew = (await search.json()).total === 0;

    const upsert = (properties: Record<string, string>) =>
      hubspot("/batch/upsert", token, { inputs: [{ id: email, idProperty: "email", properties }] });

    let response = await upsert({ ...core, ...details });
    if (response.status === 400) {
      // A renamed or restricted custom property must not cost us the lead. Keep the standard fields.
      console.error("HubSpot rejected the inquiry details:", (await response.json().catch(() => null))?.category);
      response = await upsert(core);
    }
    if (!response.ok) console.error("HubSpot API error:", response.status);
    return { saved: response.ok, isNew };
  } catch (error) {
    console.error("HubSpot request failed:", error instanceof Error ? error.name : "unknown");
    return { saved: false, isNew: false };
  }
}

export async function POST(request: Request) {
  try {
    const token = process.env.HUBSPOT_ACCESS_TOKEN;
    if (!token) return fail("This form is not connected on this version of the site.", 500);

    const rawBody = await request.text();
    if (rawBody.length > 16_384) return fail("Your inquiry is too large. Please shorten the project details.", 413);

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      body = parsed as Record<string, unknown>;
    } catch {
      return fail("Please submit a valid inquiry.", 400);
    }

    // Silently accept bot submissions that fill the hidden field. There is no leadId, so they never count as a lead.
    if (line(body.website, 10)) return NextResponse.json({ success: true, acknowledgementSent: false });

    const name = line(body.name, 200);
    const email = line(body.email, 300).toLowerCase();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const currency = body.currency === "PKR" || body.currency === "USD" ? body.currency : "";

    if (
      name.length < 2 || name.length > 120 ||
      !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) || email.length > 254 ||
      message.length < 10 || message.length > 6000 || !currency
    ) {
      return fail("Please check your name, email, pricing currency and project details, then try again.", 400);
    }

    if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"))
      return fail("You've sent several inquiries in a short time. Please wait a few minutes.", 429);

    const phone = line(body.phone, 30);
    const company = line(body.company, 150);
    const projectPackage = line(body.package, 150);
    const budget = line(body.budget, 100);
    const consultation = line(body.consultation, 120);
    const form = line(body.form, 60);
    const givenId = line(body.submissionId, 64);
    const leadId = /^[\w-]{8,64}$/.test(givenId) ? givenId : crypto.randomUUID();

    const tags = (body.attribution && typeof body.attribution === "object" ? body.attribution : {}) as Record<string, unknown>;
    const attribution = ATTRIBUTION_FIELDS.map((key) => [key, line(tags[key], 100)]).filter(([, value]) => value)
      .map(([key, value]) => `${key}=${value}`).join(", ");

    // Campaign details go into the existing project_details property, so HubSpot needs no new fields.
    const notes = [
      form && `Form: ${form}`,
      consultation && `Requested call: ${consultation}`,
      attribution && `Source: ${attribution}`,
    ].filter(Boolean).join("\n");

    const [firstname, ...rest] = name.split(/\s+/);
    const { saved, isNew } = await saveToHubSpot(
      token, email,
      // Blank answers are left out so they never erase what is already on the contact.
      { email, firstname, ...(rest.length && { lastname: rest.join(" ") }), ...(phone && { phone }), ...(company && { company }) },
      {
        project_package: projectPackage,
        project_budget: budget,
        project_details: notes ? `${message}\n\n${notes}` : message,
        preferred_currency: currency,
        lead_source: "Zeyvion Digital Website",
      },
    );

    const port = Number(process.env.SMTP_PORT || 465);
    const mail = nodemailer.createTransport({
      host: process.env.SMTP_HOST, port, secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10_000,
    });
    const from = `"Zeyvion Digital Team" <${TEAM_EMAIL}>`;
    const send = async (label: string, options: SendMailOptions) => {
      try {
        await mail.sendMail({ from, ...options });
        return true;
      } catch (error) {
        console.error(`${label} email error:`, (error as { code?: string })?.code ?? "unknown");
        return false;
      }
    };

    const callLine = consultation ? `You asked for a call on ${consultation}. This time is not booked until we confirm it by email.` : "";
    const html = (value: string) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

    const [notified, acknowledgementSent] = await Promise.all([
      send("Owner notification", {
        to: process.env.LEAD_NOTIFY_EMAIL || TEAM_EMAIL,
        replyTo: { name, address: email },
        messageId: `<lead-${leadId}@zeyviondigital.com>`, // the same for a retry, so mail apps can merge repeats
        subject: `New lead: ${company || name}${projectPackage ? ` - ${projectPackage}` : ""}`,
        text: [
          ...(saved ? [] : ["NOT SAVED IN HUBSPOT. Add this contact by hand.", ""]),
          `Name: ${name}`, `Business: ${company || "-"}`, `Email: ${email}`, `Phone: ${phone || "-"}`,
          `Service: ${projectPackage || "-"}`, `Budget: ${budget || "-"} (${currency})`, notes, "", message,
        ].join("\n"),
      }),
      // Only a new contact gets a confirmation, so the form can't be used to send someone repeated email.
      isNew ? send("Acknowledgement", {
        to: email,
        replyTo: TEAM_EMAIL,
        subject: "We Received Your Inquiry – Zeyvion Digital",
        text: `Hi ${firstname},

Thank you for contacting Zeyvion Digital!

We have successfully received your project inquiry. Our team will review your requirements and aims to get back to you within 24 business hours.
${callLine && `\n${callLine}\n`}
We appreciate your interest in working with us.

Best regards,
Zeyvion Digital Team
${TEAM_EMAIL}`,
        html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;color:#172033;">
              <h2 style="color:#4338ca;">Thank You for Contacting Zeyvion Digital!</h2>
              <p>Hi ${html(firstname)},</p>
              <p>We have successfully received your project inquiry.</p>
              <p>Our team will review your requirements and aims to get back to you within <strong>24 business hours</strong>.</p>
              ${callLine && `<p>${html(callLine)}</p>`}
              <p>We appreciate your interest in working with us.</p>
              <p style="margin-top:30px;">Best regards,<br><strong>Zeyvion Digital Team</strong><br>${TEAM_EMAIL}</p>
            </div>`,
      }) : false,
    ]);

    // The lead is safe if either the CRM or the owner's inbox has it.
    if (!saved && !notified) return fail("We couldn't save your inquiry.", 502);
    return NextResponse.json({ success: true, acknowledgementSent, leadId });
  } catch (error) {
    console.error("Contact API error:", error instanceof Error ? error.name : "unknown");
    return fail("Something went wrong.", 500);
  }
}
