import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, company, service, budget, message } =
      await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"NEXORA Website Lead" <${process.env.EMAIL_USER}>`,
      to: "zohaibmalikzm401@gmail.com",
      replyTo: email,
      subject: `🚀 New Project Inquiry: ${service} — ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0B1120; color: #ffffff; padding: 28px; border-radius: 16px; border: 1px solid #1E293B;">
          <h2 style="margin: 0 0 8px; color: #38BDF8;">New Project Inquiry — NEXORA</h2>
          <p style="margin: 0 0 20px; color: #94A3B8; font-size: 13px;">You received a new lead from the NEXORA Technologies website.</p>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #94A3B8; width: 130px;">Client Name:</td>
              <td style="padding: 8px 0; color: #ffffff; font-weight: bold;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Email:</td>
              <td style="padding: 8px 0; color: #38BDF8;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Phone:</td>
              <td style="padding: 8px 0; color: #ffffff;">${phone || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Company:</td>
              <td style="padding: 8px 0; color: #ffffff;">${company || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Service:</td>
              <td style="padding: 8px 0; color: #38BDF8; font-weight: bold;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Budget:</td>
              <td style="padding: 8px 0; color: #34D399; font-weight: bold;">${budget}</td>
            </tr>
          </table>

          <div style="margin-top: 20px; padding: 16px; background: #101827; border-radius: 12px; border: 1px solid #1E293B;">
            <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; color: #94A3B8;">Project Details</p>
            <p style="margin: 0; color: #E2E8F0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or use WhatsApp." },
      { status: 500 }
    );
  }
}