# Google Sheets Lead CRM & Option A Email Notification Setup
**Accelerate Media Rwanda — Lead Generation Portal**

This guide sets up **Option A**: every enquiry submitted on the site automatically appends a row to your Google Sheet **and** dispatches an instant email alert to **`hello@acceleratemedia.rw`** plus an automatic confirmation email to the prospective client — with zero external SMTP credentials required on Vercel.

---

## 1. Create Your Google Spreadsheet

1. Go to [Google Sheets](https://sheets.new) and create a new blank spreadsheet.
2. Name the spreadsheet: **Accelerate Media — Client Inquiries CRM**.
3. In **Row 1** of **Sheet1**, enter the following 12 column headers:

| A | B | C | D | E | F | G | H | I | J | K | L |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Submission Date** | **Full Name** | **Company Name** | **Email Address** | **Phone Number** | **Industry** | **Campaign Objective** | **Start Date** | **Monthly Budget** | **Additional Notes** | **Lead Status** | **Source / Ref** |

---

## 2. Add the Option A Google Apps Script Webhook (Sheet + Instant Emails)

1. In your Google Sheet, click **Extensions** → **Apps Script**.
2. Delete any placeholder code and paste this script:

```javascript
/**
 * Accelerate Media Rwanda — Option A Lead CRM + Email Notifier
 * 1) Appends enquiry row to Google Sheets
 * 2) Emails instant team alert to hello@acceleratemedia.rw (Reply-To: visitor email)
 * 3) Sends customer confirmation email (Reply-To: hello@acceleratemedia.rw)
 */
var TEAM_NOTIFY_EMAIL = "hello@acceleratemedia.rw";
var BRAND_NAME = "Accelerate Media Rwanda";
var WHATSAPP_DISPLAY = "+250 796 883 398";

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var submissionDate = data.submissionDate || new Date().toLocaleString();
    var fullName = data.fullName || "";
    var companyName = data.companyName || "";
    var email = (data.email || "").trim();
    var phone = data.phone || "";
    var industry = data.industry || "";
    var service = data.service || "General Enquiry";
    var campaignStartDate = data.campaignStartDate || "";
    var budget = data.budget || "";
    var message = data.message || "";
    var leadStatus = data.leadStatus || "New";
    var sourceRef = [data.type || "Inquiry", data.referenceNumber || ""].filter(Boolean).join(" | ");

    // 1. Append lead row to Google Sheet
    sheet.appendRow([
      submissionDate,
      fullName,
      companyName,
      email,
      phone,
      industry,
      service,
      campaignStartDate,
      budget,
      message,
      leadStatus,
      sourceRef
    ]);

    var skipEmails = Boolean(data.skipEmailNotifications);

    // 2. Send instant alert email only when Next.js SMTP / Resend is not already sending directly
    if (!skipEmails) {
      var teamTo = data.notifyEmail || TEAM_NOTIFY_EMAIL;
      var teamSubject = "[New Website Enquiry] " + fullName + " (" + companyName + ") — " + service;
      var teamBody =
        "New Campaign Enquiry on Accelerate Media Rwanda\n" +
        "==============================================\n\n" +
        "Date:      " + submissionDate + "\n" +
        "Name:      " + fullName + "\n" +
        "Company:   " + companyName + "\n" +
        "Email:     " + email + "\n" +
        "Phone/WA:  " + phone + "\n" +
        "Source:    " + industry + " (" + sourceRef + ")\n" +
        "Package:   " + service + "\n" +
        (budget ? "Budget:    " + budget + "\n" : "") +
        (campaignStartDate ? "Start:     " + campaignStartDate + "\n" : "") +
        "\nMessage:\n" + (message || "No extra notes provided.") + "\n\n" +
        "Tip: Click Reply in Gmail to reply directly to " + email;

      try {
        MailApp.sendEmail({
          to: teamTo,
          subject: teamSubject,
          body: teamBody,
          name: BRAND_NAME,
          replyTo: email || TEAM_NOTIFY_EMAIL
        });
      } catch (mailErr) {
        Logger.log("Team alert email failed: " + mailErr);
      }

      // 3. Send automatic confirmation email to customer
      if (email && email.indexOf("@") !== -1) {
        try {
          var replyTo = data.replyToEmail || TEAM_NOTIFY_EMAIL;
          var clientSubject = "We received your Accelerate Media enquiry — " + companyName;
          var clientBody =
            "Hello " + (fullName || "there") + ",\n\n" +
            "Thank you for contacting Accelerate Media Rwanda regarding " + service + " for " + companyName + ".\n\n" +
            "Our commercial team is reviewing your enquiry and will respond within 24 hours.\n\n" +
            "Need an immediate response?\n" +
            "• WhatsApp / Call: " + WHATSAPP_DISPLAY + " (https://wa.me/250796883398)\n" +
            "• Email: " + TEAM_NOTIFY_EMAIL + "\n\n" +
            "Best regards,\n" +
            "Accelerate Media Rwanda Ltd.\n" +
            "P.O. Box 5595, KG 9 Ave, House No. 11 (near RDB), Kigali, Rwanda\n" +
            "https://acceleratemedia.rw";

          MailApp.sendEmail({
            to: email,
            subject: clientSubject,
            body: clientBody,
            name: BRAND_NAME,
            replyTo: replyTo
          });
        } catch (clientMailErr) {
          Logger.log("Visitor confirmation email failed: " + clientMailErr);
        }
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "Lead logged and emails dispatched" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (`Ctrl+S` / `Cmd+S`).

---

## 3. Deploy the Web App & Authorize Email Permissions

> [!IMPORTANT]
> Make sure you sign into Google Sheets / Apps Script with the Gmail/Google Workspace account you want emails delivered from (ideally **`hello@acceleratemedia.rw`** on Google Workspace, or your business Gmail that forwards/monitors leads). Apps Script's `MailApp` sends from that authorized Google account and sets **`Reply-To: hello@acceleratemedia.rw`**.

1. Click **Deploy** → **New deployment** (top right of Apps Script editor).
2. Click the gear icon next to **Select type** and pick **Web app**.
3. Configure:
   - **Description**: `Accelerate Media Lead CRM v2 (Option A Email + Sheet)`
   - **Execute as**: `Me`
   - **Who has access**: **`Anyone`** *(required so Vercel can POST leads cleanly)*
4. Click **Deploy**, click **Authorize access**, and accept permissions (including Spreadsheet + Send Email).
5. Copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

---

## 4. Set Environment Variables in Vercel (and `.env.local` for Local Testing)

In **Vercel → Project Settings → Environment Variables**, add:

```env
GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_REAL_DEPLOYMENT_ID/exec"
NOTIFICATION_EMAIL="hello@acceleratemedia.rw"
NEXT_PUBLIC_SALES_EMAIL="hello@acceleratemedia.rw"
NEXT_PUBLIC_SUPPORT_EMAIL="hello@acceleratemedia.rw"
NEXT_PUBLIC_PHONE_NUMBER="+250 796 883 398"
NEXT_PUBLIC_WHATSAPP_NUMBER="250796883398"
```

Then click **Redeploy** in Vercel so the live preview URL (and `acceleratemedia.rw` once attached) immediately begins syncing all forms:
- **Campaign Visualiser** (`POST /api/inquiries`)
- **Get On Board Form** (`POST /api/inquiries`)
- **Contact Page / Proposal / Planner / Consultation / Media Kit** (`POST /api/leads/*`)
