# Google Sheets Lead CRM Setup Guide (Phase 1)
**Accelerate Media Rwanda — Lead Generation Portal**

This guide provides the 2-minute setup to connect your Phase 1 Landing Page inquiries directly into a Google Sheet spreadsheet that acts as your live CRM.

---

## 1. Create Your Google Spreadsheet

1. Go to [Google Sheets](https://sheets.new) and create a new blank spreadsheet.
2. Name the spreadsheet: **Accelerate Media — Client Inquiries (Phase 1 CRM)**.
3. In **Row 1** of **Sheet1**, enter the following column headers:

| A | B | C | D | E | F | G | H | I | J | K |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Submission Date** | **Full Name** | **Company Name** | **Email Address** | **Phone Number** | **Industry** | **Campaign Objective** | **Start Date** | **Monthly Budget** | **Additional Notes** | **Lead Status** |

> [!TIP]
> You can style the header row with a dark background, bold white text, and freeze row 1 (`View` > `Freeze` > `1 row`).

---

## 2. Add the Google Apps Script Webhook

1. In your Google Sheet, click **Extensions** > **Apps Script**.
2. Delete any existing code in the script editor and paste the following:

```javascript
/**
 * Accelerate Media Rwanda — Phase 1 Lead Capture Webhook
 * Receives POST inquiries from the website and appends a row automatically.
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var submissionDate = data.submissionDate || new Date().toLocaleString();
    var fullName = data.fullName || "";
    var companyName = data.companyName || "";
    var email = data.email || "";
    var phone = data.phone || "";
    var industry = data.industry || "";
    var service = data.service || "";               // Campaign Objective
    var campaignStartDate = data.campaignStartDate || "";
    var budget = data.budget || "";
    var message = data.message || "";
    var leadStatus = data.leadStatus || "New";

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
      leadStatus
    ]);

    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Lead row appended successfully" 
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click the **Save** icon (diskette) or press `Ctrl + S`. Name the script project `Accelerate Media Lead Webhook`.

---

## 3. Deploy the Web App

1. In the top-right corner of Apps Script, click the blue **Deploy** button > **New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in the deployment details:
   - **Description**: `Accelerate Media Lead Webhook v1`
   - **Execute as**: `Me (your-email@gmail.com)`
   - **Who has access**: **`Anyone`** *(Crucial so the Next.js server can transmit leads securely without OAuth prompts)*
4. Click **Deploy**.
5. Grant access permissions when prompted by Google.
6. Copy the resulting **Web App URL** (it looks like: `https://script.google.com/macros/s/AKfycbx.../exec`).

---

## 4. Connect to Your Application

Open your `.env` file in the project and paste the copied URL:

```env
GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/AKfycbx.../exec"
```

Restart your Next.js server (`npm run dev` or redeploy on Vercel).

---

## 5. How the Client Manages Leads (CRM Features)

The client can now use this Google Sheet as their Phase 1 CRM:

1. **Live Lead Alerts**: Whenever a visitor submits an inquiry, a new row appears in real-time.
2. **Update Status**: In Column H (**Lead Status**), use dropdown validation for:
   - `New`
   - `Contacted`
   - `Proposal Sent`
   - `Meeting Scheduled`
   - `Won`
   - `Closed`
3. **Filter & Sort**: Use Google Sheets filters to sort by service (`Branding & Identity`, `Digital Marketing`, `In-Bus Digital Network`, etc.).
4. **Export**: Export anytime to CSV or Excel (`File` > `Download` > `Comma Separated Values`).

---

## 6. Phase 2 Transition Architecture

The integration uses an abstract orchestrator in `src/lib/leads/leadService.ts`. In Phase 2:
- You can seamlessly swap or combine Google Sheets with PostgreSQL, MongoDB, HubSpot, or Salesforce by modifying only `src/lib/leads/leadService.ts`.
- No changes to UI components or form routes will be needed!
