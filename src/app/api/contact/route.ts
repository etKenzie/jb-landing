import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  const errors = messages[await getLocale()].errors;

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const company = String(body.company ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const product = String(body.product ?? "").trim();

    if (!name || !email || !message || !emailPattern.test(email)) {
      return NextResponse.json(
        { error: errors.required },
        { status: 400 }
      );
    }

    if (name.length > 120 || message.length > 4000) {
      return NextResponse.json(
        { error: errors.tooLong },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !to) {
      console.info("Contact form received without email delivery configured.", {
        name,
        email,
        company,
        product,
      });
      return NextResponse.json({ success: true, delivered: false });
    }

    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Juragan Beku <onboarding@resend.dev>",
      to,
      replyTo: email,
      subject: product
        ? `Catalog inquiry: ${product}`
        : `New inquiry from ${name}`,
      html: `
        <h2>New Juragan Beku inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone || "—")}</p>
        <p><strong>Product:</strong> ${escapeHtml(product || "—")}</p>
        <p><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ success: true, delivered: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: errors.failed },
      { status: 500 }
    );
  }
}
