import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      service,
      packageName,
      details,
      contact,
    } = body;

    const message = `
New client request

Name: ${name}
Service: ${service}
Package: ${packageName}

Details:
${details}

Client contact:
${contact}
`;

    const response = await fetch(
      `https://graph.facebook.com/v22.0/${process.env.WHATSAPP_PHONE_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: process.env.WHATSAPP_NOTIFY_NUMBER,
          type: "text",
          text: {
            body: message,
          },
        }),
      }
    );

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: "Failed to send WhatsApp notification",
    });
  }
}