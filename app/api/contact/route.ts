
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const token = process.env.HUBSPOT_ACCESS_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "CRM configuration is missing." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const {
      name,
      email,
      package: projectPackage,
      budget,
      message,
      currency,
    } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and project details are required." },
        { status: 400 }
      );
    }

    const nameParts = String(name).trim().split(/\s+/);
    const firstname = nameParts.shift() || "";
    const lastname = nameParts.join(" ");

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
              id: String(email).trim().toLowerCase(),
              idProperty: "email",
              properties: {
                email: String(email).trim().toLowerCase(),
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

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
