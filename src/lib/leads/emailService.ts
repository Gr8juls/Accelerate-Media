import { InquiryData } from "@/types/lead";

const DEFAULT_PUBLIC_EMAIL = "hello@acceleratemedia.rw";
const DEFAULT_WHATSAPP_URL = "https://wa.me/250796883398";
const DEFAULT_WHATSAPP_DISPLAY = "+250 796 883 398";

function resolveNotificationEmail(): string {
  return (
    process.env.NOTIFICATION_EMAIL ||
    process.env.NEXT_PUBLIC_SALES_EMAIL ||
    DEFAULT_PUBLIC_EMAIL
  );
}

function resolveSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const configured = Boolean(
    host &&
      user &&
      pass &&
      pass !== "your-app-specific-password" &&
      pass !== "your-app-password"
  );
  return { host, port, user, pass, configured };
}

/**
 * Returns true when Vercel/Next.js itself will dispatch emails via Resend or SMTP,
 * so external webhooks (like Google Apps Script) should skip duplicate MailApp emails.
 */
export function hasDirectEmailTransport(): boolean {
  return Boolean(process.env.RESEND_API_KEY) || resolveSmtpConfig().configured;
}

async function sendDualEmailsViaSmtp(params: {
  notificationEmail: string;
  visitorEmail: string;
  visitorReplyTo: string;
  adminSubject: string;
  adminHtml: string;
  visitorSubject: string;
  visitorHtml: string;
}): Promise<{
  attempted: boolean;
  adminSent: boolean;
  visitorSent: boolean;
  error?: string;
}> {
  const smtp = resolveSmtpConfig();
  if (!smtp.configured) {
    return { attempted: false, adminSent: false, visitorSent: false };
  }

  try {
    const nodemailer = await import("nodemailer");
    const fromEmail = `"Accelerate Media Rwanda" <${smtp.user}>`;

    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      connectionTimeout: 4500,
      greetingTimeout: 4500,
      socketTimeout: 6000,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    const [adminResult, visitorResult] = await Promise.allSettled([
      transporter.sendMail({
        from: fromEmail,
        to: params.notificationEmail,
        replyTo: params.visitorEmail,
        subject: params.adminSubject,
        html: params.adminHtml,
      }),
      transporter.sendMail({
        from: fromEmail,
        to: params.visitorEmail,
        replyTo: params.visitorReplyTo,
        subject: params.visitorSubject,
        html: params.visitorHtml,
      }),
    ]);

    if (adminResult.status === "rejected") {
      console.error("[Email Service] Admin SMTP delivery failed:", adminResult.reason);
    }
    if (visitorResult.status === "rejected") {
      console.error("[Email Service] Visitor SMTP delivery failed:", visitorResult.reason);
    }

    return {
      attempted: true,
      adminSent: adminResult.status === "fulfilled",
      visitorSent: visitorResult.status === "fulfilled",
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("[Email Service Error]", errorMsg);
    return { attempted: true, adminSent: false, visitorSent: false, error: errorMsg };
  }
}

/**
 * Handles sending automated team alerts and customer acknowledgment emails for enquiries.
 * Supports Resend HTTP API (recommended for Vercel) and Nodemailer SMTP fallback.
 * When Option A is used without Next.js email keys, Google Apps Script handles mail delivery.
 */
export async function sendInquiryEmails(lead: InquiryData): Promise<{
  adminSent: boolean;
  visitorSent: boolean;
  error?: string;
}> {
  const notificationEmail = resolveNotificationEmail();
  const replyEmail = DEFAULT_PUBLIC_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY;

  const adminSubject = `[New Inquiry] ${lead.fullName} (${lead.companyName}) — ${lead.service}`;
  const visitorSubject = `Thank you for contacting Accelerate Media — We've received your inquiry`;

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
      <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 24px 32px;">
        <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.5px;">
          Accelerate Media Rwanda
        </h1>
        <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.85);">
          New Client Inquiry Received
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
          <a href="https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}"
             style="display: inline-block; background: #1E273D; border: 1px solid #2A3750; color: #34D399; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
            Open WhatsApp Chat
          </a>
        </div>
      </div>
    </div>
  `;

  const visitorHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
      <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 24px 32px;">
        <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #FFFFFF;">
          Accelerate Media Rwanda
        </h1>
        <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">
          Rwanda&apos;s First In-Bus Digital Advertising Network
        </p>
      </div>

      <div style="padding: 32px; background: #0F172A;">
        <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #F8FAFC;">
          Hello ${lead.fullName},
        </h2>
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #CBD5E1;">
          Thank you for reaching out to <strong>Accelerate Media</strong>. We have received your enquiry regarding <strong>${lead.service}</strong> for <strong>${lead.companyName}</strong>.
        </p>
        <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #CBD5E1;">
          Our commercial team is reviewing your requirements and will reach out to you within <strong>24 hours</strong> with recommended bus coverage and next steps.
        </p>

        <div style="background: #182032; border-left: 3px solid #FF004F; border-radius: 4px 8px 8px 4px; padding: 16px; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 700; color: #94A3B8; text-transform: uppercase;">
            Your Enquiry Summary:
          </p>
          <p style="margin: 0 0 4px 0; font-size: 13px; color: #F1F5F9;"><strong>Service:</strong> ${lead.service}</p>
          <p style="margin: 0; font-size: 13px; color: #F1F5F9;"><strong>Company:</strong> ${lead.companyName}</p>
        </div>

        <p style="margin: 0 0 24px 0; font-size: 13px; line-height: 1.6; color: #94A3B8;">
          Need urgent assistance? Reply to this email or message our team directly on WhatsApp:
        </p>

        <div style="text-align: left; margin-bottom: 32px;">
          <a href="${DEFAULT_WHATSAPP_URL}" style="display: inline-block; background: #25D366; color: #0A0F1C; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
            Chat on WhatsApp (${DEFAULT_WHATSAPP_DISPLAY})
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #232F46; margin: 24px 0;" />

        <div style="font-size: 12px; color: #64748B; line-height: 1.5;">
          <strong style="color: #94A3B8;">Accelerate Media Rwanda Ltd.</strong><br />
          P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda<br />
          Email: ${DEFAULT_PUBLIC_EMAIL} | Web: acceleratemedia.rw
        </div>
      </div>
    </div>
  `;

  // Option C: Resend HTTP API (zero SMTP port blocking on Vercel serverless)
  if (resendApiKey) {
    try {
      const fromSender =
        process.env.RESEND_FROM || `Accelerate Media <${DEFAULT_PUBLIC_EMAIL}>`;
      const adminRecipients = notificationEmail
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean);

      const [adminRes, visitorRes] = await Promise.allSettled([
        fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromSender,
            to: adminRecipients,
            reply_to: lead.email,
            subject: adminSubject,
            html: adminHtml,
          }),
        }),
        fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromSender,
            to: [lead.email],
            reply_to: replyEmail,
            subject: visitorSubject,
            html: visitorHtml,
          }),
        }),
      ]);

      return {
        adminSent: adminRes.status === "fulfilled" && adminRes.value.ok,
        visitorSent: visitorRes.status === "fulfilled" && visitorRes.value.ok,
      };
    } catch (resendErr) {
      console.warn("[Email Service] Resend API error:", resendErr);
    }
  }

  // Option B: Standard SMTP (Nodemailer)
  const smtpResult = await sendDualEmailsViaSmtp({
    notificationEmail,
    visitorEmail: lead.email,
    visitorReplyTo: replyEmail,
    adminSubject,
    adminHtml,
    visitorSubject,
    visitorHtml,
  });

  if (smtpResult.attempted) {
    return {
      adminSent: smtpResult.adminSent,
      visitorSent: smtpResult.visitorSent,
      ...(smtpResult.error ? { error: smtpResult.error } : {}),
    };
  }

  console.log(
    `[Email Service] Next.js SMTP/Resend not configured (using Option A Apps Script webhook email to ${notificationEmail}).`
  );
  return {
    adminSent: false,
    visitorSent: false,
    error: "Next.js SMTP/Resend not configured; notifications rely on Google Apps Script webhook.",
  };
}

export interface WaitlistEmailPayload {
  name: string;
  email: string;
  company: string;
  role: string;
  referenceNumber: string;
}

/**
 * Sends waitlist acknowledgment to applicant and alert to Accelerate Media team.
 */
export async function sendWaitlistEmails(data: WaitlistEmailPayload): Promise<{
  adminSent: boolean;
  visitorSent: boolean;
  error?: string;
}> {
  const { name, email, company, role, referenceNumber } = data;
  const notificationEmail = resolveNotificationEmail();
  const resendApiKey = process.env.RESEND_API_KEY;

  const adminSubject = `[Waitlist Joined] ${name} (${company}) — ${role.toUpperCase()} [${referenceNumber}]`;
  const visitorSubject = `You're on the Accelerate Media Phase 1 Waitlist [${referenceNumber}]`;

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
      <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 24px 32px;">
        <span style="display:inline-block; font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; background: rgba(0,0,0,0.25); padding: 4px 10px; border-radius: 99px; margin-bottom: 8px;">
          New Waitlist Lead
        </span>
        <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #FFFFFF;">
          ${name} joined the Phase 1 Waitlist
        </h1>
        <p style="margin: 4px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.85);">
          Ref: ${referenceNumber} | Tier: ${role.toUpperCase()}
        </p>
      </div>

      <div style="padding: 28px 32px; background: #0F172A;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 8px 0; color: #94A3B8; font-size: 13px; width: 140px;">Applicant Name:</td>
            <td style="padding: 8px 0; color: #F8FAFC; font-size: 14px; font-weight: 700;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Organization:</td>
            <td style="padding: 8px 0; color: #F8FAFC; font-size: 14px; font-weight: 600;">${company}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Role / Tier:</td>
            <td style="padding: 8px 0; color: #FF004F; font-size: 13px; font-weight: 700;">${role.toUpperCase()}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Work Email:</td>
            <td style="padding: 8px 0; color: #38BDF8; font-size: 13px; font-weight: 600;">
              <a href="mailto:${email}" style="color: #38BDF8; text-decoration: none;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94A3B8; font-size: 13px;">Reference ID:</td>
            <td style="padding: 8px 0; color: #F8FAFC; font-size: 13px; font-mono;">${referenceNumber}</td>
          </tr>
        </table>

        <div style="text-align: center; padding-top: 12px;">
          <a href="mailto:${email}?subject=Accelerate%20Media%20Phase%201%20Early%20Access%20-%20${encodeURIComponent(referenceNumber)}"
             style="display: inline-block; background: #FF004F; color: #FFFFFF; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 24px; border-radius: 8px; margin-right: 8px;">
            Reply to ${name}
          </a>
        </div>
      </div>
    </div>
  `;

  const visitorHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1C; color: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #1E273D;">
      <div style="background: linear-gradient(135deg, #FF004F 0%, #B80038 100%); padding: 28px 32px;">
        <span style="display:inline-block; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; background: rgba(0,0,0,0.3); padding: 4px 12px; border-radius: 99px; margin-bottom: 10px;">
          Phase 1 Founding Partner
        </span>
        <h1 style="margin: 0; font-size: 22px; font-weight: 900; color: #FFFFFF;">
          You&apos;re on the list, ${name}!
        </h1>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">
          Confirmation Code: <strong style="color: #FFF;">${referenceNumber}</strong>
        </p>
      </div>

      <div style="padding: 32px; background: #0F172A;">
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #CBD5E1;">
          Thank you for joining the Accelerate Media early access waitlist for <strong>${company}</strong>.
          You have secured priority access for our Kigali public transit digital screen network launch.
        </p>

        <div style="background: #182032; border: 1px solid #232F46; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 10px 0; font-size: 12px; font-weight: 800; color: #FF004F; text-transform: uppercase; letter-spacing: 0.5px;">
            Your Founding Partner Privileges:
          </p>
          <ul style="margin: 0; padding-left: 20px; color: #E2E8F0; font-size: 13px; line-height: 1.8;">
            <li><strong>Locked-in Pilot Rates:</strong> Up to 25% launch discount locked in before general rates open.</li>
            <li><strong>Priority Route Allocation:</strong> First pick of Kigali&apos;s prime commuter corridors (Remera, Kimironko, Nyabugogo).</li>
            <li><strong>Direct Campaign Briefing:</strong> 1-on-1 strategy call with our media operations team.</li>
          </ul>
        </div>

        <p style="margin: 0 0 20px 0; font-size: 13px; line-height: 1.6; color: #94A3B8;">
          Want to discuss a custom corridor package right away? Reach out directly via WhatsApp:
        </p>

        <div style="text-align: left; margin-bottom: 28px;">
          <a href="${DEFAULT_WHATSAPP_URL}?text=${encodeURIComponent(`Hello Accelerate Media, I just joined the waitlist (${referenceNumber}) for ${company}.`)}"
             style="display: inline-block; background: #25D366; color: #0A0F1C; font-size: 13px; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
            Chat on WhatsApp (${DEFAULT_WHATSAPP_DISPLAY})
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #232F46; margin: 24px 0;" />

        <div style="font-size: 12px; color: #64748B; line-height: 1.5;">
          <strong style="color: #94A3B8;">Accelerate Media Rwanda Ltd.</strong><br />
          P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda<br />
          Email: ${DEFAULT_PUBLIC_EMAIL} | Web: acceleratemedia.rw
        </div>
      </div>
    </div>
  `;

  if (resendApiKey) {
    try {
      const fromSender =
        process.env.RESEND_FROM || `Accelerate Media <${DEFAULT_PUBLIC_EMAIL}>`;
      const adminRecipients = notificationEmail
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean);

      const [adminRes, visitorRes] = await Promise.allSettled([
        fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromSender,
            to: adminRecipients,
            reply_to: email,
            subject: adminSubject,
            html: adminHtml,
          }),
        }),
        fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromSender,
            to: [email],
            reply_to: DEFAULT_PUBLIC_EMAIL,
            subject: visitorSubject,
            html: visitorHtml,
          }),
        }),
      ]);

      return {
        adminSent: adminRes.status === "fulfilled" && adminRes.value.ok,
        visitorSent: visitorRes.status === "fulfilled" && visitorRes.value.ok,
      };
    } catch (resendErr) {
      console.warn("[Waitlist Email] Resend API error:", resendErr);
    }
  }

  const smtpResult = await sendDualEmailsViaSmtp({
    notificationEmail,
    visitorEmail: email,
    visitorReplyTo: DEFAULT_PUBLIC_EMAIL,
    adminSubject,
    adminHtml,
    visitorSubject,
    visitorHtml,
  });

  if (smtpResult.attempted) {
    return {
      adminSent: smtpResult.adminSent,
      visitorSent: smtpResult.visitorSent,
      ...(smtpResult.error ? { error: smtpResult.error } : {}),
    };
  }

  console.log(
    `[Waitlist Email] Delegated to Option A Apps Script webhook -> ${notificationEmail} | Applicant: ${name} (${email}) | Ref: ${referenceNumber}`
  );
  return {
    adminSent: false,
    visitorSent: false,
    error: "Next.js SMTP/Resend not configured; notifications rely on Google Apps Script webhook.",
  };
}
