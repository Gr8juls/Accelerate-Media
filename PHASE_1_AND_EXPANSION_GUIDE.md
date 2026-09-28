# Accelerate Media Rwanda — Phase 1 Architecture & Future Expansion Guide

## 1. Overview & Business Objective

This project has been configured as **Phase 1** of Accelerate Media Rwanda's digital ecosystem.

While the complete corporate website with interactive transit maps, ROI calculators, case study modal systems, and blog is fully developed and safely preserved in the codebase, Phase 1 prioritizes an immediate **high-converting lead generation landing page**.

---

## 2. Key Phase 1 Landing Page Sections

1. **Cinematic Hero**:
   - High-impact growth & visibility headline.
   - Value proposition for startups, SMEs, and corporate enterprises.
   - Direct CTA buttons: *"Request a Free Consultation"* & *"WhatsApp Quick Chat"*.
   - Live trust metrics: 850k+ daily reach, 100+ campaigns, 11 districts, 98% client retention.

2. **About Accelerate Media**:
   - Mission statement and company overview.
   - 4 foundational pillars: Strategic Precision, Creative Storytelling, Omnichannel Distribution, and Enterprise Reliability.

3. **Services & Capabilities (Phase 1 Focus)**:
   - **Branding & Identity**
   - **Social Media Management**
   - **Digital Marketing**
   - **Content Creation**
   - **Media Production**
   - **Marketing Strategy**
   - Featured highlight: Rwanda's synchronized in-bus digital transit screen network.

4. **Why Choose Us**:
   - Creative Excellence, Strategic Thinking, Professional Execution, and Results-Oriented Approach.

5. **Inquiry / Lead Generation Desk**:
   - Direct form capturing: Full Name, Company Name, Email Address, Phone Number, Service of Interest, and Project Description.
   - 24-Hour Executive response SLA & confidentiality badge.

6. **Final Call-to-Action**:
   - Closing banner with direct phone link (`+250 788 310 900`).

7. **Footer & Compliance**:
   - Kigali Heights address, contact details, social links, and copyright.

---

## 3. Lead Management & Google Sheets CRM Pipeline

```
[ Visitor Submits Inquiry ]
           │
           ▼
[ /api/inquiries Validation ]
           │
 ┌─────────┼──────────────────────────────┐
 │         │                              │
 ▼         ▼                              ▼
[ Primary CRM ]          [ Email Notifications ]         [ Database Backup ]
Google Sheets Append     1. Alert to Commercial Desk     MongoDB Atlas Upsert
(Instant row creation)   2. Confirmation to Visitor      (Zero Lead Loss)
```

- **Primary CRM**: Appends directly to the client's Google Sheet (`GOOGLE_SHEETS_WEBHOOK_URL`).
- **Internal Alert**: Dispatches instant notification email to `sales@acceleratemedia.rw` / `proposals@acceleratemedia.rw`.
- **Visitor Acknowledgment**: Dispatches a branded confirmation email to the submitter confirming a response within 24 business hours.
- **Resilience**: Even if Google Sheets or SMTP is momentarily unavailable, leads are preserved in MongoDB and server telemetry.

---

## 4. How to Switch Between Phase 1 and Full Corporate Website

### Mode 1: URL Preview Switch (No Redeploy Required)
- **Phase 1 Landing Page (Public Default)**: `https://acceleratemedia.rw`
- **Full Corporate Website Preview**: `https://acceleratemedia.rw/?view=full` or `https://acceleratemedia.rw/full-site`
- Both modes include an admin control bar at the top to toggle back and forth during client reviews.

### Mode 2: Environment Variable (Instant Production Launch)
When the client gives the green light to launch the full corporate website, simply change one variable in `.env` (or in Vercel project settings):

```env
# Switch from "phase1" to "full"
NEXT_PUBLIC_SITE_MODE="full"
```

Instantly, the full corporate website becomes the default homepage without rewriting or touching any code.

---

## 5. Roadmap for Future Phases

The folder structure is modular and ready for progressive enhancement:

| Phase | Planned Capabilities | Existing Code Ready in Repo |
| :--- | :--- | :--- |
| **Phase 1 (Current)** | Lead Generation Landing Page + Google Sheets CRM | `src/components/landing/*`, `src/lib/leads/*` |
| **Phase 2 (Launch)** | Full In-Bus DOOH Network, Transit Coverage, ROI Tool | `src/app/network-coverage`, `src/components/RoiCalculator` |
| **Phase 3** | Case Studies & Video Commercial Showcase | `src/app/case-studies`, `src/components/CaseStudyModal` |
| **Phase 4** | Industry Insights & Thought Leadership Blog | `src/app/blog`, `src/components/BlogClient` |
| **Phase 5** | Self-Service Advertiser Portal / Proof-of-Play Telemetry | `src/app/solutions`, NextAuth, Prisma models |
