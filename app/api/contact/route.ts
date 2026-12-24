
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const token = process.env.HUBSPOT_ACCESS_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "CRM configuration is missing." },
        { status: 500 }
      );
    }

    const rawBody = await request.text();

    if (rawBody.length > 16_384) {
      return NextResponse.json(
        { error: "Your inquiry is too large. Please shorten the project details." },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json(
          { error: "Please submit a valid inquiry." },
          { status: 400 }
        );
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Please submit a valid inquiry." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string"
      ? body.name.trim().replace(/[\u0000-\u001F\u007F]/g, " ")
      : "";
    const customerEmail = typeof body.email === "string"
      ? body.email.trim().toLowerCase()
      : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const projectPackage = typeof body.package === "string" ? body.package.trim().slice(0, 150) : "";
    const budget = typeof body.budget === "string" ? body.budget.trim().slice(0, 100) : "";
    const currency = body.currency === "PKR" || body.currency === "USD" ? body.currency : "";

    // Silently accept bot submissions that fill the hidden honeypot field.
    const website = typeof body.website === "string" ? body.website.trim() : "";
    if (website) {
      return NextResponse.json({ success: true, acknowledgementSent: false });
    }

    if (
      name.length < 2 ||
      name.length > 120 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail) ||
      customerEmail.length > 254 ||
      message.length < 10 ||
      message.length > 6000 ||
      !currency
    ) {
      return NextResponse.json(
        { error: "Please check your name, email, pricing currency and project details, then try again." },
        { status: 400 }
      );
    }

    const nameParts = name.split(/\s+/);
    const firstname = nameParts.shift() || "";
    const lastname = nameParts.join(" ");

    // Check whether this contact already exists.
    const searchResponse = await fetch(
      "https://api.hubapi.com/crm/v3/objects/contacts/search",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filterGroups: [
            {
              filters: [
                {
                  propertyName: "email",
                  operator: "EQ",
                  value: customerEmail,
                },
              ],
            },
          ],
          properties: ["email"],
          limit: 1,
        }),
      }
    );

    let isNewContact = false;

    if (searchResponse.ok) {
      const searchResult = await searchResponse.json();
      isNewContact = searchResult.total === 0;
    }

    // Save inquiry in HubSpot.
    const response = await fetch(
      "https://api.hubapi.com/crm/v3/objects/contacts/batch/upsert",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: [
            {
              id: customerEmail,
              idProperty: "email",
              properties: {
                email: customerEmail,
                firstname,
                lastname,
                project_package: String(projectPackage || ""),
                project_budget: String(budget || ""),
                project_details: String(message),
                preferred_currency: String(currency || ""),
                lead_source: "Zeyvion Digital Website",
              },
            },
          ],
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("HubSpot API error:", result);

      return NextResponse.json(
        { error: "Unable to save inquiry in CRM." },
        { status: 502 }
      );
    }

    // Send confirmation only to a new contact.
    let acknowledgementSent = false;

    if (isNewContact && searchResponse.ok) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: '"Zeyvion Digital Team" <osama@zeyviondigital.com>',
          to: customerEmail,
          replyTo: "osama@zeyviondigital.com",
          subject: "We Received Your Inquiry – Zeyvion Digital",
          text: `Hi ${firstname},

Thank you for contacting Zeyvion Digital!

We have successfully received your project inquiry. Our team will review your requirements and get back to you within 24 business hours.

We appreciate your interest in working with us.

Best regards,
Zeyvion Digital Team
osama@zeyviondigital.com`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;color:#172033;">
              <h2 style="color:#6d5dfc;">Thank You for Contacting Zeyvion Digital!</h2>
              <p>Hi ${firstname.replace(/[<>&"']/g, "")},</p>
              <p>We have successfully received your project inquiry.</p>
              <p>Our team will review your requirements and get back to you within <strong>24 business hours</strong>.</p>
              <p>We appreciate your interest in working with us.</p>
              <p style="margin-top:30px;">Best regards,<br><strong>Zeyvion Digital Team</strong><br>osama@zeyviondigital.com</p>
            </div>
          `,
        });

        acknowledgementSent = true;
      } catch (emailError) {
        console.error("Acknowledgement email error:", emailError);
      }
    }

    return NextResponse.json({
      success: true,
      acknowledgementSent,
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
