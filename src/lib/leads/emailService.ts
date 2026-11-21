import { InquiryData } from "@/types/lead";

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
      connectionTimeout: 4500,
      greetingTimeout: 4500,
      socketTimeout: 6000,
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
              P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda<br />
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

export interface WaitlistEmailPayload {
  name: string;
  email: string;
  company: string;
  role: string;
  referenceNumber: string;
}

/**
 * Sends waitlist acknowledgment to applicant and alert to Accelerate Media team.
 * Supports Resend API (HTTP), SMTP (Nodemailer), and hosting log fallback.
 */
export async function sendWaitlistEmails(data: WaitlistEmailPayload): Promise<{
  adminSent: boolean;
  visitorSent: boolean;
  error?: string;
}> {
  const { name, email, company, role, referenceNumber } = data;
  const notificationEmail = process.env.NOTIFICATION_EMAIL || process.env.NEXT_PUBLIC_SALES_EMAIL || "proposals@acceleratemedia.rw";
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
          You're on the list, ${name}!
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
            <li><strong>Priority Route Allocation:</strong> First pick of Kigali's prime commuter corridors (Remera, Kimironko, Nyabugogo).</li>
            <li><strong>Direct Campaign Briefing:</strong> 1-on-1 strategy call with our media operations team.</li>
          </ul>
        </div>

        <p style="margin: 0 0 20px 0; font-size: 13px; line-height: 1.6; color: #94A3B8;">
          Want to discuss a custom corridor package right away? Reach out directly via WhatsApp:
        </p>

        <div style="text-align: left; margin-bottom: 28px;">
          <a href="https://wa.me/250796883398?text=${encodeURIComponent(`Hello Accelerate Media, I just joined the waitlist (${referenceNumber}) for ${company}.`)}" 
             style="display: inline-block; background: #25D366; color: #0A0F1C; font-size: 13px; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 8px;">
            Chat on WhatsApp (+250 796 883 398)
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #232F46; margin: 24px 0;" />

        <div style="font-size: 12px; color: #64748B; line-height: 1.5;">
          <strong style="color: #94A3B8;">Accelerate Media Rwanda Ltd.</strong><br />
          P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda<br />
          Email: hello@acceleratemedia.rw | Web: acceleratemedia.rw
        </div>
      </div>
    </div>
  `;

  // Option A: Resend API (HTTP REST — zero port blocking on Render)
  if (resendApiKey) {
    try {
      const fromSender = process.env.RESEND_FROM || "Accelerate Media <onboarding@resend.dev>";
      const adminRecipients = notificationEmail.split(",").map((e) => e.trim()).filter(Boolean);
      
      const adminPromise = fetch("https://api.resend.com/emails", {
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
      });

      const visitorPromise = fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(5000),
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromSender,
          to: [email],
          subject: visitorSubject,
          html: visitorHtml,
        }),
      });

      const [adminRes, visitorRes] = await Promise.allSettled([adminPromise, visitorPromise]);
      const adminSent = adminRes.status === "fulfilled" && (adminRes.value as Response).ok;
      const visitorSent = visitorRes.status === "fulfilled" && (visitorRes.value as Response).ok;
      return { adminSent, visitorSent };
    } catch (resendErr) {
      console.warn("[Waitlist Email] Resend API error:", resendErr);
    }
  }

  // Option B: Standard SMTP (Nodemailer)
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const isSmtpConfigured = Boolean(smtpHost && smtpUser && smtpPass && smtpPass !== "your-app-specific-password");

  if (isSmtpConfigured) {
    try {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        connectionTimeout: 4500,
        greetingTimeout: 4500,
        socketTimeout: 6000,
        auth: { user: smtpUser, pass: smtpPass },
      });

      const fromEmail = `"Accelerate Media Rwanda" <${smtpUser}>`;

      const adminPromise = transporter.sendMail({
        from: fromEmail,
        to: notificationEmail,
        replyTo: email,
        subject: adminSubject,
        html: adminHtml,
      });

      const visitorPromise = transporter.sendMail({
        from: fromEmail,
        to: email,
        subject: visitorSubject,
        html: visitorHtml,
      });

      const [adminRes, visitorRes] = await Promise.allSettled([adminPromise, visitorPromise]);
      return {
        adminSent: adminRes.status === "fulfilled",
        visitorSent: visitorRes.status === "fulfilled",
      };
    } catch (smtpErr) {
      console.warn("[Waitlist Email] SMTP error:", smtpErr);
    }
  }

  // Fallback: Structured Server Log Telemetry
  console.log(`[Waitlist Email Alert - Simulated] To: ${notificationEmail} | Applicant: ${name} (${email}) | Ref: ${referenceNumber}`);
  return {
    adminSent: false,
    visitorSent: false,
    error: "No email provider configured (set RESEND_API_KEY or SMTP credentials in hosting dashboard).",
  };
}
