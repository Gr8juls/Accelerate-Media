"""
Generates a valid, multi-page, beautifully styled PDF rate card for Accelerate Media Rwanda.
Standard PDF 1.4 syntax, zero external dependencies required.
"""
import os

def create_pdf():
    os.makedirs("public/media", exist_ok=True)
    out_path = "public/media/Accelerate_Media_Rwanda_Rate_Card_2026.pdf"

    # We will build a 2-page executive commercial rate card
    # Page 1: Brand introduction, network scope, display specifications, corridor telemetry
    # Page 2: Pricing tiers, ROI calculation models, technical specs, booking terms & contact
    
    stream1 = """
0.039 0.059 0.110 rg
0 0 595 842 re f
0.055 0.082 0.149 rg
0 720 595 122 re f
1.0 0.0 0.31 rg
0 716 595 4 re f

BT
/F2 24 Tf
1 1 1 rg
40 780 Td
(ACCELERATE MEDIA RWANDA) Tj
ET

BT
/F1 11 Tf
1.0 0.0 0.31 rg
40 758 Td
(OFFICIAL COMMERCIAL RATE CARD & TRANSIT NETWORK AUDIT -- 2026) Tj
ET

BT
/F1 9 Tf
0.7 0.75 0.85 rg
40 738 Td
(Rwanda's Premier In-Bus Digital Out-Of-Home Network | Kigali Heights 4th Floor) Tj
ET

BT
/F2 16 Tf
1 1 1 rg
40 680 Td
(1. Network Infrastructure & Fleet Reach) Tj
ET

BT
/F1 10 Tf
0.8 0.85 0.95 rg
40 660 Td
(Accelerate Media operates high-brightness commercial transit screens across express coach lines.) Tj
40 644 Td
(- Total Fleet Reach: 350+ Express Coaches & Urban Transit Buses) Tj
40 628 Td
(- Active Digital Displays: 700+ Synchronized Industrial 1080p IPS Panels) Tj
40 612 Td
(- Monthly Commuter Audience: 2,400,000+ Verified Unique Passenger Trips) Tj
40 596 Td
(- Average Journey Dwell Time: 135 Minutes of Captive, High-Attention Exposure) Tj
ET

0.082 0.118 0.196 rg
35 440 525 130 re f
0.15 0.20 0.30 RG
1 w
35 440 525 130 re s

BT
/F2 12 Tf
1.0 0.0 0.31 rg
50 545 Td
(TOP HIGH-DENSITY TRANSIT CORRIDORS) Tj
ET

BT
/F2 9 Tf
1 1 1 rg
50 522 Td
(Route Corridor                   Distance    Daily Commuters   Est. Monthly Impressions) Tj
ET

BT
/F1 9 Tf
0.8 0.85 0.95 rg
50 502 Td
(Kigali -- Musanze Expressway       98 km          48,500                1,455,000) Tj
50 484 Td
(Kigali -- Rubavu / Lake Kivu      155 km          36,200                1,086,000) Tj
50 466 Td
(Kigali -- Huye / Butare Trunk     134 km          42,100                1,263,000) Tj
50 448 Td
(Kigali Urban Core Express         Network         85,000                2,550,000) Tj
ET

BT
/F2 16 Tf
1 1 1 rg
40 400 Td
(2. Technical Specifications & Creative Formats) Tj
ET

BT
/F1 10 Tf
0.8 0.85 0.95 rg
40 375 Td
(- Display Hardware: Commercial-grade 21.5-inch / 32-inch IPS Anti-Glare Screens) Tj
40 357 Td
(- Resolution: 1920 x 1080 (Full HD 16:9 Aspect Ratio), 60 FPS Smooth Playback) Tj
40 339 Td
(- Supported Creative: MP4, MOV, H.264 high-profile video, static motion graphics) Tj
40 321 Td
(- Audio Standard: Dual stereo forward-cabin audio or subtitle-optimized captions) Tj
40 303 Td
(- Proof of Play: Cloud GPS telemetry logging timestamp, bus ID, and coordinates) Tj
ET

0.082 0.118 0.196 rg
35 120 525 150 re f
0.2 0.8 0.5 RG
1 w
35 120 525 150 re s

BT
/F2 12 Tf
0.2 0.9 0.5 rg
50 245 Td
(WHY IN-BUS TRANSIT ADVERTISING OUTPERFORMS HIGHWAY BILLBOARDS) Tj
ET

BT
/F1 9.5 Tf
0.9 0.9 0.9 rg
50 220 Td
(1. Zero Ad-Skipping: Passengers are seated with unobstructed sightlines for 2+ hours.) Tj
50 200 Td
(2. Prime Purchasing Demographic: High-earning intercity travelers, traders, students, executives.) Tj
50 180 Td
(3. High Frequency: Dynamic 15s/30s video loops deliver repeated message retention.) Tj
50 160 Td
(4. 100% Verified Playback: Detailed transmission reports issued at campaign conclusion.) Tj
50 140 Td
(5. Seamless Direct Action: Commuter smartphone usage triggers immediate QR and USSD conversions.) Tj
ET

BT
/F1 8.5 Tf
0.5 0.6 0.7 rg
40 50 Td
(Accelerate Media Rwanda Ltd | Page 1 of 2 | Confidential Corporate Document | www.acceleratemedia.rw) Tj
ET
"""

    stream2 = """
0.039 0.059 0.110 rg
0 0 595 842 re f
0.055 0.082 0.149 rg
0 740 595 102 re f
1.0 0.0 0.31 rg
0 736 595 4 re f

BT
/F2 20 Tf
1 1 1 rg
40 795 Td
(2026 COMMERCIAL PRICING & CAMPAIGN TIERS) Tj
ET

BT
/F1 10 Tf
1.0 0.0 0.31 rg
40 770 Td
(Tailored for Rwandan Banking, Telecoms, FMCG, Government & Enterprise Brands) Tj
ET

0.07 0.10 0.18 rg
35 550 525 160 re f
0.2 0.3 0.45 RG
1 w
35 550 525 160 re s

BT
/F2 13 Tf
1 1 1 rg
50 685 Td
(TIER 1 -- REGIONAL CORRIDOR FLIGHT (15s Motion Spot)) Tj
ET

BT
/F1 9.5 Tf
0.85 0.9 0.95 rg
50 660 Td
(- Deployment: 50 Express Coaches across selected arterial routes (e.g. Kigali-Musanze)) Tj
50 642 Td
(- Display Frequency: 15-second spot running every 12-minute loop across 100 active screens) Tj
50 624 Td
(- Minimum Flight: 4 Weeks (28 continuous broadcasting days)) Tj
50 606 Td
(- Guaranteed Impressions: 2,520,000+ Verified Passenger Screen Impacts) Tj
50 588 Td
(- Standard Indicative Investment: 7,600,000 RWF (Volume & agency discounts apply)) Tj
50 570 Td
(- Includes: Mid-flight telemetry reports and proof-of-play certification certificate.) Tj
ET

0.07 0.10 0.18 rg
35 360 525 160 re f
1.0 0.0 0.31 RG
1.5 w
35 360 525 160 re s

BT
/F2 13 Tf
1.0 0.0 0.31 rg
50 495 Td
(TIER 2 -- NATIONAL REACH CAMPAIGN (30s Prime Video Spot)) Tj
ET

BT
/F1 9.5 Tf
0.85 0.9 0.95 rg
50 470 Td
(- Deployment: 100 Express Coaches covering all 4 provincial trunks + Kigali Urban) Tj
50 452 Td
(- Display Frequency: 30-second prime video spot with high audio clarity) Tj
50 434 Td
(- Duration: 8 Weeks (56 continuous broadcast days)) Tj
50 416 Td
(- Projected Impressions: 8,064,000+ High-Impact Captive Impressions) Tj
50 398 Td
(- Standard Indicative Investment: 24,320,000 RWF) Tj
50 380 Td
(- Includes: Dedicated account director, weekly playback audit, demographic analysis.) Tj
ET

0.07 0.10 0.18 rg
35 170 525 160 re f
0.9 0.6 0.1 RG
1 w
35 170 525 160 re s

BT
/F2 13 Tf
0.9 0.7 0.2 rg
50 305 Td
(TIER 3 -- EXCLUSIVE FLEET DOMINATION (National Takeover)) Tj
ET

BT
/F1 9.5 Tf
0.85 0.9 0.95 rg
50 280 Td
(- Deployment: Up to 250+ Coaches with complete screen loop exclusivity) Tj
50 262 Td
(- Format: Custom content segments, brand games, co-branded route announcements) Tj
50 244 Td
(- Campaign Period: 12 to 52 Weeks (Quarterly / Annual Master Services Agreement)) Tj
50 226 Td
(- Custom Enterprise Quote upon request. Full RURA regulatory compliance included.) Tj
50 208 Td
(- Ideal for: National telecom launches, major financial product rollouts, civic campaigns.) Tj
ET

0.05 0.07 0.13 rg
35 70 525 80 re f
1 w
0.15 0.22 0.35 RG
35 70 525 80 re s

BT
/F2 11 Tf
1 1 1 rg
50 130 Td
(HOW TO BOOK YOUR FLIGHT / CONTACT CORPORATE SALES) Tj
ET

BT
/F1 9 Tf
0.8 0.85 0.95 rg
50 110 Td
(Headquarters: Kigali Heights Commercial Complex, 4th Floor, Kimihurura, Kigali, Rwanda) Tj
50 94 Td
(Phone / WhatsApp: +250 788 310 900  |  Email: sales@acceleratemedia.rw  |  proposals@acceleratemedia.rw) Tj
50 78 Td
(Website & Interactive RFP Portal: https://acceleratemedia.rw) Tj
ET

BT
/F1 8.5 Tf
0.5 0.6 0.7 rg
40 40 Td
(Accelerate Media Rwanda Ltd | Page 2 of 2 | (C) 2026 Accelerate Media. All Rights Reserved.) Tj
ET
"""

    stream1_clean = stream1.strip()
    stream2_clean = stream2.strip()
    
    # Calculate object offsets
    obj1 = "<< /Type /Catalog /Pages 2 0 R >>"
    obj2 = "<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>"
    obj3 = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 5 0 R /Resources << /Font << /F1 7 0 R /F2 8 0 R >> >> >>"
    obj4 = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 6 0 R /Resources << /Font << /F1 7 0 R /F2 8 0 R >> >> >>"
    obj5 = f"<< /Length {len(stream1_clean.encode('latin1'))} >>\nstream\n{stream1_clean}\nendstream"
    obj6 = f"<< /Length {len(stream2_clean.encode('latin1'))} >>\nstream\n{stream2_clean}\nendstream"
    obj7 = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    obj8 = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"

    objects = [obj1, obj2, obj3, obj4, obj5, obj6, obj7, obj8]

    pdf = "%PDF-1.4\n"
    offsets = []
    
    for i, obj in enumerate(objects, 1):
        offsets.append(len(pdf.encode('latin1')))
        pdf += f"{i} 0 obj\n{obj}\nendobj\n"
        
    xref_offset = len(pdf.encode('latin1'))
    pdf += f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n"
    for off in offsets:
        pdf += f"{off:010d} 00000 n \n"
        
    pdf += f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n"

    with open(out_path, "wb") as f:
        f.write(pdf.encode('latin1'))
        
    print(f"Created Rate Card PDF at {out_path} ({os.path.getsize(out_path)} bytes)")

if __name__ == "__main__":
    create_pdf()
