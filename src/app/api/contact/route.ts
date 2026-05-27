import { Resend } from "resend";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  company?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() || "New portfolio inquiry";
    const projectType = body.projectType?.trim() || "Not specified";
    const budget = body.budget?.trim() || "Not specified";
    const timeline = body.timeline?.trim() || "Not specified";
    const message = body.message?.trim() ?? "";
    const company = body.company?.trim() ?? "";

    // Honeypot anti-spam field.
    if (company) {
      return Response.json({ success: true });
    }

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return Response.json(
        { error: "Please write a slightly longer message." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return Response.json(
        { error: "RESEND_API_KEY is missing." },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const fromEmail =
      process.env.RESEND_FROM_EMAIL ?? "Royian Portfolio <onboarding@resend.dev>";

    const toEmail =
      process.env.CONTACT_TO_EMAIL ?? "royian.chowdhury27@gmail.com";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeProjectType = escapeHtml(projectType);
    const safeBudget = escapeHtml(budget);
    const safeTimeline = escapeHtml(timeline);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b; max-width: 680px;">
          <div style="padding: 24px; border-radius: 20px; background: #09090b; color: #ffffff;">
            <h1 style="margin: 0; font-size: 24px;">New portfolio inquiry</h1>
            <p style="margin: 8px 0 0; color: #d4d4d8;">Someone contacted you from your ePortfolio.</p>
          </div>

          <div style="padding: 24px; border: 1px solid #e4e4e7; border-radius: 20px; margin-top: 20px;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Project Type:</strong> ${safeProjectType}</p>
            <p><strong>Budget:</strong> ${safeBudget}</p>
            <p><strong>Timeline:</strong> ${safeTimeline}</p>

            <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 24px 0;" />

            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
        </div>
      `,
      text: `
New portfolio inquiry

Name: ${name}
Email: ${email}
Subject: ${subject}
Project Type: ${projectType}
Budget: ${budget}
Timeline: ${timeline}

Message:
${message}
      `,
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ success: true, data });
  } catch {
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}