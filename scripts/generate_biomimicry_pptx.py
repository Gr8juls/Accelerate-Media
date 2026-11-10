import zipfile
import os

def create_biomimicry_pptx(output_path="public/Biomimicry_Engineering_Presentation.pptx"):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    # 16:9 widescreen dimensions in EMU
    SLIDE_WIDTH = 12192000
    SLIDE_HEIGHT = 6858000

    slides_data = [
        {
            "num": 1,
            "badge": "KEYNOTE BRIEFING • 2026",
            "title": "BIOMIMICRY",
            "subtitle": "3.8 Billion Years of Nature's R&D Solving 21st-Century Engineering",
            "is_title": True,
            "theme_accent": "10B981", # Emerald
            "cards": [
                {"title": "Evolutionary Design", "desc": "3.8B years of rigorous trial, error, and natural optimization."},
                {"title": "High Energy Efficiency", "desc": "Organisms thrive under ambient pressures and room temperatures."},
                {"title": "Zero-Waste Closed Loops", "desc": "In nature, every output becomes feedstock for another system."}
            ]
        },
        {
            "num": 2,
            "badge": "AERODYNAMICS & ACOUSTICS",
            "title": "The Shinkansen Bullet Train & The Kingfisher",
            "subtitle": "Eliminating Sonic Booms Through Avian Aerodynamics",
            "is_title": False,
            "theme_accent": "06B6D4", # Cyan
            "problem": "The Challenge: Exiting narrow tunnels at 300 km/h pushed air into massive sonic shockwaves, causing structural stress and 100dB residential disturbance.",
            "nature": "Nature's Solution: The Kingfisher dives seamlessly from air into water—a medium 800x denser—with zero splash or deceleration turbulence.",
            "solution": "Engineering Application: Chief engineer and birdwatcher Eiji Nakatsu remodeled the train's front nose after the Kingfisher's bill.",
            "metrics": [
                {"label": "10% Faster", "sub": "Operating velocity reached 320 km/h"},
                {"label": "15% Less Power", "sub": "Drastic aerodynamic drag reduction"},
                {"label": "0 Sonic Booms", "sub": "Compliant with 70dB noise limits"}
            ]
        },
        {
            "num": 3,
            "badge": "MATERIAL SCIENCE & ADHESION",
            "title": "Gecko Tape: Reversible Adhesion",
            "subtitle": "Harnessing Molecular Van der Waals Forces Without Chemical Glue",
            "is_title": False,
            "theme_accent": "F59E0B", # Amber
            "problem": "The Challenge: Chemical glues degrade over cycles, leave residue, fail in sub-zero/space vacuums, and lose bond under dust contamination.",
            "nature": "Nature's Solution: Geckos climb slick glass surfaces effortlessly using millions of microscopic foot hairs (setae) ending in nanoscale spatulae.",
            "solution": "Engineering Application: Synthetic micro-fibrillar silicone pads that bond via Van der Waals molecular attraction—activated only when sheared in one direction.",
            "metrics": [
                {"label": "300 kg Load", "sub": "Handheld climbing pad capacity"},
                {"label": "Zero Residue", "sub": "100% reversible dry attachment"},
                {"label": "NASA Proven", "sub": "Deployed for orbital satellite capture"}
            ]
        },
        {
            "num": 4,
            "badge": "SUSTAINABLE ARCHITECTURE",
            "title": "Eastgate Centre & Termite Mound HVAC",
            "subtitle": "Passive Thermoregulation in Commercial Skyscrapers",
            "is_title": False,
            "theme_accent": "10B981", # Emerald
            "problem": "The Challenge: Conventional commercial HVAC systems consume over 40% of an office tower's lifetime energy budget and maintenance costs.",
            "nature": "Nature's Solution: African *Macrotermes* mounds maintain a constant internal 31°C year-round while external ambient temperatures fluctuate from 2°C to 40°C.",
            "solution": "Engineering Application: Architect Mick Pearce built Harare's Eastgate Centre using convective air currents, thermal mass concrete, and natural roof chimneys.",
            "metrics": [
                {"label": "35% Less Energy", "sub": "Compared to standard Harare buildings"},
                {"label": "$3.5M+ Saved", "sub": "Upfront air conditioning capital avoided"},
                {"label": "Zero Chillers", "sub": "100% passive diurnal heat dissipation"}
            ]
        },
        {
            "num": 5,
            "badge": "FLUID DYNAMICS & HEALTHCARE",
            "title": "Sharkskin Riblets & Bio-Film Resistance",
            "subtitle": "Micro-Topography Defeating Drag and Hospital Superbugs",
            "is_title": False,
            "theme_accent": "3B82F6", # Blue
            "problem": "The Challenge: Marine vessel drag increases global shipping fuel burn by 25%; hospital-acquired bacterial biofilms resist chemical antibiotics.",
            "nature": "Nature's Solution: Fast-moving sharks stay barnacle-free and streamlined using diamond-patterned dermal denticles (micro-grooves) that disrupt vortices.",
            "solution": "Engineering Application: Laser-etched 'Sharklet' micro-patterns applied to aircraft fuselages for drag reduction and hospital touchpoints to prevent bacterial colonization.",
            "metrics": [
                {"label": "3-5% Fuel Saved", "sub": "Commercial aviation drag reduction"},
                {"label": "94% Less Bacteria", "sub": "Staph and E. coli attachment inhibition"},
                {"label": "Non-Toxic", "sub": "Purely physical defense with zero chemicals"}
            ]
        },
        {
            "num": 6,
            "badge": "NANOTECHNOLOGY & SURFACES",
            "title": "The Lotus Effect: Superhydrophobicity",
            "subtitle": "Self-Cleaning Nanostructures for Energy & Infrastructure",
            "is_title": False,
            "theme_accent": "EC4899", # Pink
            "problem": "The Challenge: Dust and environmental contamination degrade solar panel yields by up to 30%, requiring millions of gallons of water to wash.",
            "nature": "Nature's Solution: Sacred Lotus (*Nelumbo nucifera*) leaves emerge spotless from muddy ponds thanks to microscopic epidermal papillae coated with hydrophobic wax.",
            "solution": "Engineering Application: Nanostructured coatings create a water contact angle >160°. Rolling water droplets pick up particulate dirt instead of spreading it.",
            "metrics": [
                {"label": "165° Angle", "sub": "True superhydrophobic droplet beading"},
                {"label": "+25% Solar Yield", "sub": "Retained efficiency in arid environments"},
                {"label": "Self-Cleaning", "sub": "Rain naturally washes facade particles"}
            ]
        },
        {
            "num": 7,
            "badge": "RENEWABLE ENERGY",
            "title": "Humpback Whale Tubercles",
            "subtitle": "Revolutionizing Wind Turbines with Serrated Hydrodynamics",
            "is_title": False,
            "theme_accent": "8B5CF6", # Violet
            "problem": "The Challenge: Wind turbines and aircraft wings suffer sudden aerodynamic stall when tilted at steep angles, losing efficiency and generating violent turbulence.",
            "nature": "Nature's Solution: Despite weighing 30+ tons, humpback whales execute nimble underwater acrobatics thanks to scalloped bumps (tubercles) on their flippers.",
            "solution": "Engineering Application: WhalePower incorporated leading-edge bumps onto wind turbine blades, channeling airflow into tight vortices that delay boundary layer separation.",
            "metrics": [
                {"label": "32% Less Drag", "sub": "Boundary layer airflow stabilization"},
                {"label": "40% Stall Delay", "sub": "Turbines operate at steeper wind angles"},
                {"label": "+20% Capture", "sub": "Significantly higher harvest in low winds"}
            ]
        },
        {
            "num": 8,
            "badge": "ADVANCED BIO-MATERIALS",
            "title": "Spider Dragline Silk",
            "subtitle": "Ambient Synthesis Outperforming Kevlar and Titanium",
            "is_title": False,
            "theme_accent": "F97316", # Orange
            "problem": "The Challenge: High-tensile synthetic fibers (carbon fiber, Kevlar) require petrochemical feedstocks, 1,000°C temperatures, and toxic solvents.",
            "nature": "Nature's Solution: Spiders spin dragline silk at room temperature using an aqueous protein solution—yielding fiber 5x stronger than steel by weight.",
            "solution": "Engineering Application: Recombinant DNA technology using precision yeast and bacterial fermentation (Spiber, Bolt Threads) to bio-manufacture synthetic silk proteins.",
            "metrics": [
                {"label": "5x Steel Strength", "sub": "Equivalent tensile strength per weight"},
                {"label": "3x Kevlar Toughness", "sub": "Extraordinary mechanical kinetic absorption"},
                {"label": "100% Biodegradable", "sub": "Synthesized with zero petroleum inputs"}
            ]
        },
        {
            "num": 9,
            "badge": "SYSTEMS LOGISTICS & PACKAGING",
            "title": "Slime Mold & Fungal Mycelium",
            "subtitle": "Biological Computation and Circular Structural Foams",
            "is_title": False,
            "theme_accent": "10B981", # Emerald
            "problem": "The Challenge: Complex distribution network optimization is NP-hard; expanded polystyrene (Styrofoam) takes 500+ years to decompose in landfills.",
            "nature": "Nature's Solution: Single-celled *Physarum polycephalum* builds mathematically optimal nutrient networks; mycelium roots bind agricultural waste into shock-absorbing matrices.",
            "solution": "Engineering Application: Slime-mold algorithms optimize rail and telecom routing; Ecovative grows 100% home-compostable protective packaging in 7 days.",
            "metrics": [
                {"label": "26 Hours", "sub": "Slime mold duplicated Tokyo rail grid"},
                {"label": "45-Day Decay", "sub": "Mycelium breaks down into garden soil"},
                {"label": "Zero Petrochemicals", "sub": "Agricultural byproduct valorization"}
            ]
        },
        {
            "num": 10,
            "badge": "FUTURE ROADMAP & SYNTHESIS",
            "title": "The Next Frontier: Generative Biomimetic AI",
            "subtitle": "Unifying 3.8 Billion Years of Natural Intelligence with Deep Learning",
            "is_title": False,
            "theme_accent": "06B6D4", # Cyan
            "problem": "The Vision: Humanity spent 250 years designing in isolation using brute-force mechanics and fossil fuels. The future belongs to biological principles.",
            "nature": "Key Tenet: Nature runs on sunlight, fits form to function, recycles everything, banks on diversity, and operates at local scale without toxic waste.",
            "solution": "The 3 Strategic Pillars for Engineering Teams:",
            "metrics": [
                {"label": "1. AI Molecular Gen", "sub": "Diffusion models simulating enzyme folding"},
                {"label": "2. Living Concrete", "sub": "Bacteria-infused self-healing infrastructure"},
                {"label": "3. Industrial Symbiosis", "sub": "Circular manufacturing loops mimicking forests"}
            ]
        }
    ]

    # OpenXML Theme XML
    THEME_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Biomimicry Dark Theme">
  <a:themeElements>
    <a:clrScheme name="ModernDark">
      <a:dk1><a:srgbClr val="0D1117"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="161B22"/></a:dk2>
      <a:lt2><a:srgbClr val="94A3B8"/></a:lt2>
      <a:accent1><a:srgbClr val="10B981"/></a:accent1>
      <a:accent2><a:srgbClr val="06B6D4"/></a:accent2>
      <a:accent3><a:srgbClr val="F59E0B"/></a:accent3>
      <a:accent4><a:srgbClr val="3B82F6"/></a:accent4>
      <a:accent5><a:srgbClr val="EC4899"/></a:accent5>
      <a:accent6><a:srgbClr val="8B5CF6"/></a:accent6>
      <a:hlink><a:srgbClr val="38BDF8"/></a:hlink>
      <a:folHlink><a:srgbClr val="818CF8"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="ModernFonts">
      <a:majorFont><a:latin typeface="Arial"/></a:majorFont>
      <a:minorFont><a:latin typeface="Arial"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Clean">
      <a:fillStyleLst><a:solidFill><a:srgbClr val="161B22"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:srgbClr val="30363D"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:srgbClr val="0D1117"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>"""

    # Build Content Types
    content_types_entries = [
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
        '<Default Extension="xml" ContentType="application/xml"/>',
        '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
        '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
        '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
        '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
    ]
    for s in slides_data:
        content_types_entries.append(f'<Override PartName="/ppt/slides/slide{s["num"]}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>')

    CONTENT_TYPES = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  {''.join(content_types_entries)}
</Types>"""

    RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>"""

    pres_rels_entries = [
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>'
    ]
    sld_id_entries = []
    for idx, s in enumerate(slides_data, start=2):
        r_id = f"rId{idx}"
        pres_rels_entries.append(f'<Relationship Id="{r_id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{s["num"]}.xml"/>')
        sld_id_entries.append(f'<p:sldId id="{255 + s["num"]}" r:id="{r_id}"/>')

    PRES_RELS = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  {''.join(pres_rels_entries)}
</Relationships>"""

    PRESENTATION = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>
    {''.join(sld_id_entries)}
  </p:sldIdLst>
  <p:sldSz cx="{SLIDE_WIDTH}" cy="{SLIDE_HEIGHT}"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>"""

    SLIDE_MASTER = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst>
    <p:sldLayoutId id="2147483649" r:id="rId1"/>
  </p:sldLayoutIdLst>
  <p:txStyles>
    <p:titleStyle><a:lvl1pPr><a:defRPr sz="4000" b="1"/></a:lvl1pPr></p:titleStyle>
    <p:bodyStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:bodyStyle>
    <p:otherStyle><a:lvl1pPr><a:defRPr sz="1400"/></a:lvl1pPr></p:otherStyle>
  </p:txStyles>
</p:sldMaster>"""

    MASTER_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>"""

    SLIDE_LAYOUT = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" type="blank">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvPr></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrLst/></p:clrMapOvr>
</p:sldLayout>"""

    LAYOUT_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>"""

    SLIDE_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>"""

    def escape_xml(text):
        return (str(text).replace("&", "&amp;")
                        .replace("<", "&lt;")
                        .replace(">", "&gt;")
                        .replace('"', "&quot;")
                        .replace("'", "&apos;"))

    def render_slide_xml(data):
        accent = data["theme_accent"]
        slide_no = data["num"]
        
        shapes = []
        sp_id = 2

        # 1. Dark Background Rect
        shapes.append(f"""
        <p:sp>
          <p:nvSpPr><p:cNvPr id="{sp_id}" name="BG"/><p:cNvSpPr><a:spLocks noMove="1" noResize="1"/></p:cNvSpPr><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm><a:off x="0" y="0"/><a:ext cx="{SLIDE_WIDTH}" cy="{SLIDE_HEIGHT}"/></a:xfrm>
            <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            <a:solidFill><a:srgbClr val="090D16"/></a:solidFill>
          </p:spPr>
        </p:sp>
        """)
        sp_id += 1

        # 2. Header Accent Top Bar
        shapes.append(f"""
        <p:sp>
          <p:nvSpPr><p:cNvPr id="{sp_id}" name="AccentBar"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm><a:off x="0" y="0"/><a:ext cx="{SLIDE_WIDTH}" cy="80000"/></a:xfrm>
            <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            <a:solidFill><a:srgbClr val="{accent}"/></a:solidFill>
          </p:spPr>
        </p:sp>
        """)
        sp_id += 1

        if data.get("is_title"):
            # Title slide layout
            # Pill badge
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="BadgeBox"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="1000000" y="1200000"/><a:ext cx="3600000" cy="450000"/></a:xfrm>
                <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 25000"/></a:avLst></a:prstGeom>
                <a:solidFill><a:srgbClr val="1E293B"/></a:solidFill>
                <a:ln w="12700"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:ln>
              </p:spPr>
              <p:txBody>
                <a:bodyPr anchor="ctr" lIns="100000" rIns="100000" tIns="50000" bIns="50000"/>
                <a:lstStyle/>
                <a:p>
                  <a:pPr algn="ctr"/>
                  <a:r>
                    <a:rPr lang="en-US" sz="1300" b="1"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["badge"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Hero Main Title
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="HeroTitle"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="1000000" y="1900000"/><a:ext cx="10200000" cy="1300000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="5400" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["title"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Subtitle
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="HeroSubtitle"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="1000000" y="3200000"/><a:ext cx="10200000" cy="800000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="2200"><a:solidFill><a:srgbClr val="94A3B8"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["subtitle"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # 3 Pillars Cards
            card_width = 3150000
            card_gap = 350000
            start_x = 1000000
            card_y = 4400000
            card_height = 1800000

            for i, card in enumerate(data["cards"]):
                cx = start_x + i * (card_width + card_gap)
                shapes.append(f"""
                <p:sp>
                  <p:nvSpPr><p:cNvPr id="{sp_id}" name="PillarCard{i}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
                  <p:spPr>
                    <a:xfrm><a:off x="{cx}" y="{card_y}"/><a:ext cx="{card_width}" cy="{card_height}"/></a:xfrm>
                    <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 12000"/></a:avLst></a:prstGeom>
                    <a:solidFill><a:srgbClr val="161E2E"/></a:solidFill>
                    <a:ln w="12700"><a:solidFill><a:srgbClr val="334155"/></a:solidFill></a:ln>
                  </p:spPr>
                  <p:txBody>
                    <a:bodyPr lIns="200000" rIns="200000" tIns="200000" bIns="200000"/>
                    <a:lstStyle/>
                    <a:p>
                      <a:r>
                        <a:rPr lang="en-US" sz="1800" b="1"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:rPr>
                        <a:t>{escape_xml(card["title"])}</a:t>
                      </a:r>
                    </a:p>
                    <a:p>
                      <a:pPr marL="0" spaceBefore="80000"/>
                      <a:r>
                        <a:rPr lang="en-US" sz="1300"><a:solidFill><a:srgbClr val="CBD5E1"/></a:solidFill></a:rPr>
                        <a:t>{escape_xml(card["desc"])}</a:t>
                      </a:r>
                    </a:p>
                  </p:txBody>
                </p:sp>
                """)
                sp_id += 1

        else:
            # Content Slide Layout
            # Top Badge & Slide Number
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="BadgeBox"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="800000" y="450000"/><a:ext cx="5000000" cy="350000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="1200" b="1"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["badge"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Slide Number on Right
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="SlideNum"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="10500000" y="450000"/><a:ext cx="1000000" cy="350000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:pPr algn="r"/>
                  <a:r>
                    <a:rPr lang="en-US" sz="1200" b="1"><a:solidFill><a:srgbClr val="64748B"/></a:solidFill></a:rPr>
                    <a:t>{slide_no:02d} / 10</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Title
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="SlideTitle"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="800000" y="850000"/><a:ext cx="10600000" cy="700000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="3000" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["title"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Subtitle
            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="SlideSubtitle"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="800000" y="1550000"/><a:ext cx="10600000" cy="450000"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="0" tIns="0"/>
                <a:lstStyle/>
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="1500"><a:solidFill><a:srgbClr val="94A3B8"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["subtitle"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Left Analysis Box (Problem / Nature / Engineering Solution)
            left_x = 800000
            left_y = 2200000
            left_w = 6600000
            left_h = 4100000

            shapes.append(f"""
            <p:sp>
              <p:nvSpPr><p:cNvPr id="{sp_id}" name="AnalysisCard"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
              <p:spPr>
                <a:xfrm><a:off x="{left_x}" y="{left_y}"/><a:ext cx="{left_w}" cy="{left_h}"/></a:xfrm>
                <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 8000"/></a:avLst></a:prstGeom>
                <a:solidFill><a:srgbClr val="111827"/></a:solidFill>
                <a:ln w="12700"><a:solidFill><a:srgbClr val="1F2937"/></a:solidFill></a:ln>
              </p:spPr>
              <p:txBody>
                <a:bodyPr lIns="250000" rIns="250000" tIns="250000" bIns="250000"/>
                <a:lstStyle/>
                
                <!-- Section 1: Problem -->
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="1300" b="1"><a:solidFill><a:srgbClr val="EF4444"/></a:solidFill></a:rPr>
                    <a:t>• THE ENGINEERING PROBLEM</a:t>
                  </a:r>
                </a:p>
                <a:p>
                  <a:pPr spaceBefore="40000" spaceAfter="120000"/>
                  <a:r>
                    <a:rPr lang="en-US" sz="1350"><a:solidFill><a:srgbClr val="D1D5DB"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["problem"])}</a:t>
                  </a:r>
                </a:p>

                <!-- Section 2: Nature Blueprint -->
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="1300" b="1"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:rPr>
                    <a:t>• BIOLOGICAL BLUEPRINT</a:t>
                  </a:r>
                </a:p>
                <a:p>
                  <a:pPr spaceBefore="40000" spaceAfter="120000"/>
                  <a:r>
                    <a:rPr lang="en-US" sz="1350"><a:solidFill><a:srgbClr val="D1D5DB"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["nature"])}</a:t>
                  </a:r>
                </a:p>

                <!-- Section 3: Engineering Implementation -->
                <a:p>
                  <a:r>
                    <a:rPr lang="en-US" sz="1300" b="1"><a:solidFill><a:srgbClr val="38BDF8"/></a:solidFill></a:rPr>
                    <a:t>• SYNTHETIC TRANSLATION</a:t>
                  </a:r>
                </a:p>
                <a:p>
                  <a:pPr spaceBefore="40000"/>
                  <a:r>
                    <a:rPr lang="en-US" sz="1350"><a:solidFill><a:srgbClr val="D1D5DB"/></a:solidFill></a:rPr>
                    <a:t>{escape_xml(data["solution"])}</a:t>
                  </a:r>
                </a:p>
              </p:txBody>
            </p:sp>
            """)
            sp_id += 1

            # Right 3 Metrics / Key Performance Stat Cards
            right_x = 7650000
            right_w = 3750000
            metric_h = 1220000
            gap = 220000

            for i, metric in enumerate(data["metrics"]):
                my = left_y + i * (metric_h + gap)
                shapes.append(f"""
                <p:sp>
                  <p:nvSpPr><p:cNvPr id="{sp_id}" name="MetricCard{i}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
                  <p:spPr>
                    <a:xfrm><a:off x="{right_x}" y="{my}"/><a:ext cx="{right_w}" cy="{metric_h}"/></a:xfrm>
                    <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 12000"/></a:avLst></a:prstGeom>
                    <a:solidFill><a:srgbClr val="161E2E"/></a:solidFill>
                    <a:ln w="12700"><a:solidFill><a:srgbClr val="334155"/></a:solidFill></a:ln>
                  </p:spPr>
                  <p:txBody>
                    <a:bodyPr lIns="200000" rIns="200000" tIns="180000" bIns="180000" anchor="ctr"/>
                    <a:lstStyle/>
                    <a:p>
                      <a:r>
                        <a:rPr lang="en-US" sz="2200" b="1"><a:solidFill><a:srgbClr val="{accent}"/></a:solidFill></a:rPr>
                        <a:t>{escape_xml(metric["label"])}</a:t>
                      </a:r>
                    </a:p>
                    <a:p>
                      <a:pPr spaceBefore="30000"/>
                      <a:r>
                        <a:rPr lang="en-US" sz="1200"><a:solidFill><a:srgbClr val="94A3B8"/></a:solidFill></a:rPr>
                        <a:t>{escape_xml(metric["sub"])}</a:t>
                      </a:r>
                    </a:p>
                  </p:txBody>
                </p:sp>
                """)
                sp_id += 1

        # Footer Metadata
        shapes.append(f"""
        <p:sp>
          <p:nvSpPr><p:cNvPr id="{sp_id}" name="Footer"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
          <p:spPr>
            <a:xfrm><a:off x="800000" y="6450000"/><a:ext cx="10600000" cy="300000"/></a:xfrm>
            <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          </p:spPr>
          <p:txBody>
            <a:bodyPr lIns="0" tIns="0"/>
            <a:lstStyle/>
            <a:p>
              <a:r>
                <a:rPr lang="en-US" sz="1000"><a:solidFill><a:srgbClr val="475569"/></a:solidFill></a:rPr>
                <a:t>BIOMIMICRY &amp; BIO-INSPIRED ENGINEERING ARCHITECTURE • 10-SLIDE COMPENDIUM</a:t>
              </a:r>
            </a:p>
          </p:txBody>
        </p:sp>
        """)

        return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      {''.join(shapes)}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrLst/></p:clrMapOvr>
</p:sld>"""

    with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", CONTENT_TYPES)
        zf.writestr("_rels/.rels", RELS)
        zf.writestr("ppt/presentation.xml", PRESENTATION)
        zf.writestr("ppt/_rels/presentation.xml.rels", PRES_RELS)
        zf.writestr("ppt/theme/theme1.xml", THEME_XML)
        zf.writestr("ppt/slideMasters/slideMaster1.xml", SLIDE_MASTER)
        zf.writestr("ppt/slideMasters/_rels/slideMaster1.xml.rels", MASTER_RELS)
        zf.writestr("ppt/slideLayouts/slideLayout1.xml", SLIDE_LAYOUT)
        zf.writestr("ppt/slideLayouts/_rels/slideLayout1.xml.rels", LAYOUT_RELS)
        
        for s in slides_data:
            slide_xml = render_slide_xml(s)
            zf.writestr(f"ppt/slides/slide{s['num']}.xml", slide_xml)
            zf.writestr(f"ppt/slides/_rels/slide{s['num']}.xml.rels", SLIDE_RELS)

    print(f"Successfully generated PowerPoint presentation at: {output_path} ({os.path.getsize(output_path)} bytes)")

if __name__ == "__main__":
    create_biomimicry_pptx("public/Biomimicry_Engineering_Presentation.pptx")
    # Also save one directly in workspace root for easy one-click access:
    create_biomimicry_pptx("Biomimicry_Engineering_Presentation.pptx")
