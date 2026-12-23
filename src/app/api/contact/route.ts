import { NextRequest, NextResponse } from "next/server";

async function getAccessToken(): Promise<string> {
  const tenantId = process.env.AZURE_TENANT_ID!;
  const clientId = process.env.AZURE_CLIENT_ID!;
  const clientSecret = process.env.AZURE_CLIENT_SECRET!;

  const res = await fetch(
    `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    }
  );

  const data = await res.json();
  if (!data.access_token) {
    throw new Error("Failed to obtain access token");
  }
  return data.access_token;
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nom, email et message sont requis" },
        { status: 400 }
      );
    }

    const mailFrom = process.env.MAIL_FROM || "contact@voomnettechnology.ci";
    const mailTo = process.env.MAIL_TO || "contact@voomnettechnology.ci";

    const accessToken = await getAccessToken();

    const emailBody = `
<h2>Nouveau message depuis le site voomnettechnology.ci</h2>
<table style="border-collapse:collapse;width:100%">
<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Nom</td><td style="padding:8px;border:1px solid #ddd">${name}</td></tr>
<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Email</td><td style="padding:8px;border:1px solid #ddd">${email}</td></tr>
${phone ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Téléphone</td><td style="padding:8px;border:1px solid #ddd">${phone}</td></tr>` : ""}
${company ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Entreprise</td><td style="padding:8px;border:1px solid #ddd">${company}</td></tr>` : ""}
<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold">Message</td><td style="padding:8px;border:1px solid #ddd">${message}</td></tr>
</table>`;

    const graphRes = await fetch(
      `https://graph.microsoft.com/v1.0/users/${mailFrom}/sendMail`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: {
            subject: `Contact site web - ${name}`,
            body: { contentType: "HTML", content: emailBody },
            toRecipients: [{ emailAddress: { address: mailTo } }],
            replyTo: [{ emailAddress: { address: email, name } }],
          },
        }),
      }
    );

    if (!graphRes.ok) {
      const err = await graphRes.text();
      console.error("Graph API error:", err);
      return NextResponse.json(
        { error: "Erreur lors de l'envoi du message" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
