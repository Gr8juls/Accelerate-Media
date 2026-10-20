import { InquiryData } from "./types";

/**
 * Handles sending automated notification and acknowledgment emails.
 * Supports standard SMTP (Nodemailer) and fallback console preview.
 */
export async function sendInquiryEmails(lead: InquiryData): Promise<{
  adminSent: boolean;
  visitorSent: boolean;
  error?: string;
}> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const notificationEmail = process.env.NOTIFICATION_EMAIL || process.env.NEXT_PUBLIC_SALES_EMAIL || "sales@acceleratemedia.rw";
  const fromEmail = smtpUser ? `"Accelerate Media Rwanda" <${smtpUser}>` : '"Accelerate Media Rwanda" <no-reply@acceleratemedia.rw>';

  const isSmtpConfigured = Boolean(smtpHost && smtpUser && smtpPass && smtpPass !== "your-app-specific-password");

  if (!isSmtpConfigured) {
    console.log("[Email Service] SMTP credentials not fully configured. Email simulation mode active.");
    console.log(`[Email Preview - Admin Alert to ${notificationEmail}]:`, {
      from: lead.fullName,
      company: lead.companyName,
      service: lead.service,
      email: lead.email,
      phone: lead.phone,
      message: lead.message,
    });
    console.log(`[Email Preview - Confirmation to ${lead.email}]: Acknowledgment queued.`);

    return {
      adminSent: false,
      visitorSent: false,
      error: "SMTP not configured. Submission was recorded in Google Sheets and database.",
    };
  }

  try {
    // Dynamic import to support environments where nodemailer may be optional
    const nodemailer = await import("nodemailer");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // 1. Notification Email to Accelerate Media Commercial Team
    const adminMailPromise = transporter.sendMail({
      from: fromEmail,
      to: notificationEmail,
      replyTo: lead.email,
      subject: `[New Inquiry] ${lead.fullName} (${lead.companyName}) — ${lead.service}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
          <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 24px 32px;">
            <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.5px;">
              Accelerate Media Rwanda
            </h1>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.85);">
              New Client Inquiry Received — Phase 1 Portal
            </p>
          </div>

          <div style="padding: 32px; background: #0F172A;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px; width: 140px;">Submission Date:</td>
                <td style="padding: 8px 0; color: #F8FAFC; font-size: 13px; font-weight: 600;">${lead.submissionDate || new Date().toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Full Name:</td>
                <td style="padding: 8px 0; color: #F8FAFC; font-size: 14px; font-weight: 600;">${lead.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Company Name:</td>
                <td style="padding: 8px 0; color: #F8FAFC; font-size: 14px; font-weight: 600;">${lead.companyName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Corporate Email:</td>
                <td style="padding: 8px 0; color: #38BDF8; font-size: 13px; font-weight: 600;">
                  <a href="mailto:${lead.email}" style="color: #38BDF8; text-decoration: none;">${lead.email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Phone / WhatsApp:</td>
                <td style="padding: 8px 0; color: #34D399; font-size: 13px; font-weight: 600;">
                  <a href="tel:${lead.phone}" style="color: #34D399; text-decoration: none;">${lead.phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Service of Interest:</td>
                <td style="padding: 8px 0; color: #FF004F; font-size: 14px; font-weight: 700;">${lead.service}</td>
              </tr>
            </table>

            <div style="background: #182032; border: 1px solid #232F46; border-radius: 8px; padding: 18px; margin-bottom: 24px;">
              <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.5px;">
                Project Description / Message:
              </p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #F1F5F9; white-space: pre-wrap;">
                ${lead.message || "No description provided."}
              </p>
            </div>

            <div style="text-align: center; padding-top: 12px;">
              <a href="mailto:${lead.email}?subject=RE:%20Accelerate%20Media%20Inquiry%20-%20${encodeURIComponent(lead.service)}" 
                 style="display: inline-block; background: #FF004F; color: #FFFFFF; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px; margin-right: 8px;">
                Reply Directly via Email
              </a>
              <a href="https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}" 
                 style="display: inline-block; background: #1E273D; border: 1px solid #2A3750; color: #34D399; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
                Open WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      `,
    });

    // 2. Automated Confirmation Email to Visitor
    const visitorMailPromise = transporter.sendMail({
      from: fromEmail,
      to: lead.email,
      subject: `Thank you for contacting Accelerate Media — We've received your inquiry`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
          <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 24px 32px;">
            <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #FFFFFF;">
              Accelerate Media
            </h1>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">
              Rwanda's Growth & Media Solutions Partner
            </p>
          </div>

          <div style="padding: 32px; background: #0F172A;">
            <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #F8FAFC;">
              Hello ${lead.fullName},
            </h2>
            <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #CBD5E1;">
              Thank you for reaching out to <strong>Accelerate Media</strong>. We have received your inquiry regarding <strong>${lead.service}</strong> for <strong>${lead.companyName}</strong>.
            </p>
            <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #CBD5E1;">
              Our commercial team is reviewing your project requirements and will reach out to you within <strong>24 business hours</strong> with initial recommendations or to schedule an exploratory discussion.
            </p>

            <div style="background: #182032; border-left: 3px solid #FF004F; border-radius: 4px 8px 8px 4px; padding: 16px; margin-bottom: 24px;">
              <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 700; color: #94A3B8; text-transform: uppercase;">
                Your Inquiry Summary:
              </p>
              <p style="margin: 0 0 4px 0; font-size: 13px; color: #F1F5F9;"><strong>Service:</strong> ${lead.service}</p>
              <p style="margin: 0; font-size: 13px; color: #F1F5F9;"><strong>Company:</strong> ${lead.companyName}</p>
            </div>

            <p style="margin: 0 0 24px 0; font-size: 13px; line-height: 1.6; color: #94A3B8;">
              Need urgent assistance? You can also message our commercial director directly on WhatsApp:
            </p>

            <div style="text-align: left; margin-bottom: 32px;">
              <a href="https://wa.me/250796883398" style="display: inline-block; background: #25D366; color: #0A0F1C; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
                Chat on WhatsApp (+250 796 883 398)
              </a>
            </div>

            <hr style="border: none; border-top: 1px solid #232F46; margin: 24px 0;" />

            <div style="font-size: 12px; color: #64748B; line-height: 1.5;">
              <strong style="color: #94A3B8;">Accelerate Media Rwanda Ltd.</strong><br />
              Kigali Heights, 4th Floor, West Wing, KG 7 Ave, Kigali, Rwanda<br />
              Email: hello@acceleratemedia.rw | Web: acceleratemedia.rw
            </div>
          </div>
        </div>
      `,
    });

    const [adminResult, visitorResult] = await Promise.allSettled([adminMailPromise, visitorMailPromise]);

    const adminSent = adminResult.status === "fulfilled";
    const visitorSent = visitorResult.status === "fulfilled";

    return { adminSent, visitorSent };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("[Email Service Error]", errorMsg);
    return { adminSent: false, visitorSent: false, error: errorMsg };
  }
}
