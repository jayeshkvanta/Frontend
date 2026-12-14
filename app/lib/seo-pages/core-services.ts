import type { LandingPage } from "./types";
import { PROJECTS_PHONE, PROJECTS_PHONE_DISPLAY, PROJECTS_WHATSAPP_HREF } from "../site";

/**
 * The four service lines shown in the Services menu and on /services.
 * Design & PMC and EPC content is taken from the Sunce company profile (R01);
 * Solar Inverter and IoT & SCADA content is drawn from the existing site pages.
 */
export const CORE_SERVICES: LandingPage[] = [
  {
    slug: "solar-inverter",
    name: "Solar Inverter Repair",
    title: "Solar Inverter Repair, AMC & O&M Services",
    description:
      "Solar inverter repair, PCB-level diagnostics, maintenance, AMC and O&M for on-grid, off-grid, hybrid, string and central inverters across India.",
    h1: "Solar Inverter Repair Services",
    kicker: "Repair · Maintenance & AMC · O&M",
    intro: [
      "A stopped inverter means zero generation, even when the solar panels are working perfectly. Sunce Renewables diagnoses the actual fault — down to the PCB and component level — and repairs it, instead of pushing you towards an expensive replacement.",
      "From a single rooftop inverter to utility-scale central inverters, our workshop in Noida and field teams across India handle repair, preventive maintenance, annual maintenance contracts and complete plant O&M.",
    ],
    keywords: [
      "solar inverter services",
      "solar inverter repair",
      "solar inverter maintenance",
      "solar inverter AMC",
      "solar inverter PCB repair",
      "solar plant O&M",
    ],
    serviceType: "Solar inverter repair and maintenance",
    areaServed: ["India"],
    image: "/design.png.webp",
    gallery: [
      { src: "/4.webp", alt: "Sunce technicians repairing solar inverter PCBs at the Noida workshop" },
      { src: "/sunce2.jpg", alt: "Technician checking string inverters on site" },
      { src: "/services/photos/inverter-pcb-testing.jpg", alt: "Technician testing a solar inverter power board at the Sunce workshop" },
      { src: "/services/photos/inverter-brands-lineup.jpg", alt: "Solar inverters from multiple brands repaired by Sunce" },
      { src: "/services/photos/inverter-imported-unit.jpg", alt: "Imported solar inverter on the repair bench" },
      { src: "/services/photos/inverter-pcb-testing.jpg", alt: "Technician testing a solar inverter power board at the Sunce workshop" },
      { src: "/services/photos/inverter-relay-board.jpg", alt: "Relay circuit on a solar inverter control board" },
    ],
    highlights: [
      "PCB & component-level repair",
      "On-grid, off-grid & hybrid",
      "String & central inverters",
      "Out-of-warranty inverters",
      "Maintenance & AMC",
      "Plant O&M",
    ],
    sections: [
      {
        heading: "Solar inverter repair",
        paragraphs: [
          "Whether the inverter is not working at all, showing an error code, tripping repeatedly or producing less power than it should, we follow a structured diagnosis before any part is replaced.",
        ],
        bullets: [
          "Troubleshooting and fault diagnosis",
          "Error code repair — grid fault, isolation fault, over-temperature, relay and DC bus errors",
          "Circuit board (PCB) repair and component replacement",
          "IGBT / MOSFET power stage, capacitor and relay replacement",
          "Cooling fan replacement and overheating repair",
          "Display, communication and monitoring repair",
          "Post-repair load and performance testing",
        ],
      },
      {
        heading: "Every type and brand",
        paragraphs: [
          "We repair on-grid, off-grid and hybrid inverters, string inverters and central inverters, in single and three phase. Our workshop regularly services Growatt, Solis, Sungrow, Huawei, GoodWe, SMA, Fronius, ABB, Delta, Schneider Electric, SolarEdge, Havells, Luminous and many other brands.",
        ],
      },
      {
        heading: "Maintenance & AMC",
        paragraphs: [
          "Most inverter failures give warning signs long before they stop — rising internal temperatures, dusty heat sinks, loose terminals, failing fans or ageing capacitors. Regular maintenance catches these early. We offer one-time maintenance visits and annual maintenance contracts for residential, commercial and industrial systems.",
        ],
      },
      {
        heading: "Solar plant operation & maintenance",
        bullets: [
          "Preventive maintenance of inverters, ACDB, DCDB and transformers",
          "Module cleaning schedules and vegetation control",
          "String monitoring and fault detection",
          "Thermal scanning for hot spots and loose connections",
          "Breakdown response and spares coordination",
          "Generation, performance ratio and downtime reports",
        ],
      },
      {
        heading: "How it works",
        bullets: [
          "1. Share the inverter brand, model, capacity and the fault or error code",
          "2. Remote technical support to narrow down the fault",
          "3. On-site inspection or pickup to our Noida workshop",
          "4. Diagnosis and a clear estimate before work starts",
          "5. Component-level repair, burn-in and load testing",
          "6. Re-installation, commissioning and warranty support",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you repair solar inverters that are out of warranty?",
        a: "Yes. Out-of-warranty and discontinued inverters are a large part of our work. Component-level repair is usually far cheaper than buying a new inverter.",
      },
      {
        q: "Do you offer annual maintenance contracts?",
        a: "Yes. We offer AMCs for residential, commercial and industrial solar systems, covering scheduled inspections, cleaning, performance testing and breakdown support.",
      },
      {
        q: "Which areas do you serve?",
        a: "We are based in Noida and serve Delhi NCR directly. For other cities we offer pickup-and-repair through our workshop and on-site support for commercial and utility plants across India.",
      },
    ],
  },
  {
    slug: "design-pmc",
    name: "Design & PMC",
    title: "Solar Design & PMC Services in India",
    description:
      "Solar plant, substation (up to 400 kV) & transmission line (66–765 kV) design, PMC and Lender's Independent Engineering. ISO 9001, 3150 MW+ delivered.",
    h1: "Solar Design & PMC Services",
    kicker: "Imagination — Innovation — Integration — Implementation",
    intro: [
      "Established in 2016, Sunce Renewables Pvt. Ltd. is a leading service provider in India in the power industry, with combined management experience of more than 10 GW across all segments of power sector development.",
      "Sunce is ISO 9001 certified and serves project owners, EPC firms, lenders, and financial institutions across India and internationally.",
    ],
    keywords: [
      "solar PMC services",
      "solar plant design company",
      "substation design engineering 220 kV 400 kV",
      "transmission line design 66 kV to 765 kV",
      "LIE services for solar projects",
      "lender independent engineer solar",
      "solar DPR and PVsyst energy yield",
      "solar design engineering",
      "substation design engineering",
      "transmission line design engineering",
      "solar project management consultancy",
      "lender's independent engineering",
    ],
    serviceType: "Solar design engineering, project management consultancy and lender's independent engineering",
    areaServed: ["India", "Zambia"],
    phones: [PROJECTS_PHONE],
    whatsappHref: PROJECTS_WHATSAPP_HREF,
    cta: {
      title: "Planning a solar, substation or transmission project?",
      text: "Talk to our engineering team about design, PMC or Lender's Independent Engineering for your project.",
    },
    image: "/sunce1.jpeg",
    gallery: [
      { src: "/services/photos/execution-site.jpg", alt: "Solar project construction with mounting structures and module rows" },
      { src: "/sunce1.jpeg", alt: "Utility-scale solar plant designed and managed by Sunce Renewables" },
      { src: "/about-meeting.png", alt: "Project planning and design review meeting" },
      { src: "/hero.webp", alt: "Ground-mounted solar plant with long module rows" },
      { src: "/sunce4.jpg", alt: "Site team installing solar modules under project supervision" },
    ],
    highlights: [
      "ISO 9001 Certified — Accredited quality management system",
      "3150 MW+ Delivered — Successfully implemented projects",
      "Full Design & PMC Coverage — End-to-end project lifecycle management",
      "LIE for Lenders — Due diligence & monitoring for financiers",
    ],
    sections: [
      {
        heading: "Who we are",
        paragraphs: ["We offer four distinct service lines:"],
        bullets: [
          "Solar & Substation Design Engineering",
          "Transmission Line (TL) Design Engineering",
          "Solar Project Management Consultancy (PMC)",
          "Engineering, Procurement & Construction (EPC)",
          "Lender's Independent Engineering (LIE)",
        ],
      },
      {
        heading: "Solar & Substation Design Engineering — Our Services",
        paragraphs: [
          "End-to-end engineering design services for utility-scale solar plants and high-voltage substations — from concept to construction-ready drawings.",
        ],
        bullets: [
          "Solar Plant Layout & Civil Design — Site layout optimization, module mounting structure (MMS) design, road & drainage planning, and civil works BOQ preparation.",
          "DC & AC Electrical Design — String sizing, inverter selection, DC cabling layout, AC collection network design, SLD, and protection coordination.",
          "Detailed Engineering Drawings — GA drawings, cable schedules, earthing & lightning protection layout, relay coordination, and as-built documentation.",
          "Substation Design (MV/HV/EHV) — 220 kV / 400 kV substation design including SLD, switchyard layout, equipment sizing, bus configuration, and bay arrangement.",
          "Protection & SCADA Engineering — Protection relay settings, inter-tripping schemes, SCADA/RTU architecture, communication network design (IEC 61850/DNP3).",
          "DPR & Energy Yield Studies — Detailed project report (DPR) preparation, PVsyst energy yield modeling, shadow analysis, and performance ratio optimization.",
        ],
      },
      {
        heading: "Design Engineering — Scope & Capabilities",
        paragraphs: ["IEC / IS standard compliant engineering packages for solar plants and substations at all voltage levels."],
      },
      {
        heading: "Solar Plant Design",
        level: 3,
        bullets: [
          "Topographic survey & soil investigation review",
          "Module & inverter (string/central) selection advisory",
          "MMS (fixed-tilt & tracker) structural design",
          "HT/LT cable sizing & routing (AutoCAD / ETAP)",
          "Evacuation line (33/66/132 kV) design",
          "Earthing & lightning protection (IEEE 80 / IS 3043)",
        ],
      },
      {
        heading: "Substation Design",
        level: 3,
        bullets: [
          "220 kV / 400 kV AIS & GIS switchyard layout",
          "Transformer sizing & tap changer selection",
          "Protection SLD (distance, differential, overcurrent)",
          "Control & relay panel GA drawings",
          "Secondary injection & FAT support",
          "Cable trench & civil structure drawings",
        ],
      },
      {
        heading: "Standards & Tools",
        level: 3,
        bullets: [
          "IEC 62109, IEC 61724, IS 1554, CEA regulations",
          "AutoCAD, ETAP, PVsyst, STAAD.Pro",
          "REVIT (BIM for substation)",
          "IEC 61850 GOOSE & SV configuration",
        ],
      },
      {
        heading: "Deliverables",
        level: 3,
        bullets: [
          "Complete DPR & feasibility report",
          "Construction-ready drawing package",
          "BOQ & technical specifications",
          "FAT / SAT procedures",
          "As-built documentation",
        ],
      },
      {
        heading: "Transmission Line (TL) Design Engineering — Our Services",
        paragraphs: [
          "End-to-end overhead HV/EHV transmission line design — from route survey to construction-ready drawings for 66 kV to 765 kV lines.",
        ],
        bullets: [
          "Tower Design & Structural Analysis — Lattice & monopole tower design, spotting, wind & ice load analysis, foundation design as per IS 802 / IEC 60826.",
          "Conductor & Hardware Selection — Conductor sizing (ACSR/ACSS/HTLS), bundle configuration, hardware fittings, vibration damper selection and stringing charts.",
          "Sag-Tension & Profile Design — Sag-tension calculations, longitudinal load analysis, ruling span methodology, and plan-profile drawings.",
          "Route Survey & ROW Planning — Desktop route selection, alignment optimization, right-of-way (ROW) planning, and obstacle clearance analysis.",
          "Protection & Earthing Design — Tower footing resistance, earth wire sizing, shielding angle, lightning & fault current analysis (IEEE/IS 3043).",
          "DPR, BOQ & Construction Drawings — Detailed project report, bill of quantities, stringing schedule, erection drawings, and statutory approval support.",
        ],
      },
      {
        heading: "Transmission Line Design — Scope & Capabilities",
        paragraphs: ["IS 802 / IEC 60826 compliant TL engineering packages for 66 kV to 765 kV overhead lines across all terrain categories."],
      },
      {
        heading: "Line Design",
        level: 3,
        bullets: [
          "Route selection & alignment study",
          "Plan-profile drawing preparation",
          "Tower spotting & schedule",
          "Sag-tension (SPANS) calculations",
          "Wind & ice load as per IS 875 / IS 802",
          "Stringing chart & erection manual",
        ],
      },
      {
        heading: "Tower & Foundation",
        level: 3,
        bullets: [
          "Lattice self-supporting & guyed towers",
          "Monopole & tubular steel pole design",
          "Pile / pad & chimney foundation design",
          "Deviation, dead-end & transposition towers",
          "Anti-climbing & anti-theft devices",
          "Insulator & hardware selection (disc/polymer)",
        ],
      },
      {
        heading: "Standards & Tools",
        level: 3,
        bullets: [
          "IS 802, IS 5613, IEC 60826, CEA regulations",
          "PLS-CADD / PLSCADD for sag-tension",
          "AutoCAD & Civil 3D for drawings",
          "STAAD.Pro / SAP2000 for tower analysis",
        ],
      },
      {
        heading: "Deliverables",
        level: 3,
        bullets: [
          "Complete DPR with route justification",
          "Tower schedule & spotting drawings",
          "Construction & erection drawings",
          "BOQ & technical specifications",
          "Statutory / forest clearance documentation",
          "As-built records & handover package",
        ],
      },
      {
        heading: "Solar Project Management Consultancy (PMC) — Our Services",
        paragraphs: ["Comprehensive PMC services ensuring smooth planning, execution, and completion of solar power projects."],
        bullets: [
          "Project Planning & Feasibility — Detailed scheduling, feasibility analysis and cost estimation to establish a solid project foundation.",
          "Design Review & Technical Support — Critical review of engineering designs and drawings with expert technical guidance throughout.",
          "Vendor & Contractor Coordination — Seamless coordination across vendors and contractors to ensure timely and quality deliveries.",
          "Site Supervision & Monitoring — On-ground supervision and real-time monitoring to keep construction firmly on track.",
          "Quality Assurance & Safety — Rigorous QA/QC protocols and safety compliance ensuring projects meet industry standards.",
          "Testing, Commissioning & Handover — Comprehensive testing and commissioning ensuring a smooth, certified project handover.",
        ],
      },
      {
        heading: "PMC Across the Solar Project Lifecycle",
        paragraphs: ["Independent and specialized PMC services to solar project owners and EPC firms across all phases:"],
        bullets: [
          "01 Pre-Planning Phase — Site assessment & resource mapping; Regulatory & grid feasibility; Preliminary cost estimation; Technology selection advisory",
          "02 Planning & Development — Detailed project scheduling; Design review & approval; Procurement strategy & RFQ; Financial model review; Technology selection advisory",
          "03 Implementation & Construction — Vendor & contractor coordination; Daily site supervision; Quality assurance & safety; Progress reporting & issue resolution; Technology selection advisory",
          "04 Operation & Asset Management — Testing & performance validation; Commissioning oversight; Project handover & documentation; Post-commissioning advisory",
        ],
      },
      {
        heading: "What is LIE?",
        paragraphs: [
          "Lender's Independent Engineering (LIE) is a specialized technical advisory service provided to banks, NBFCs, infrastructure funds, and other financial institutions financing solar power projects.",
          "Sunce Renewable's LIE team acts as the independent technical eyes and ears of lenders — conducting due diligence, financial term reviews, and construction monitoring to protect lender interests throughout the loan lifecycle.",
        ],
      },
      {
        heading: "Who We Serve",
        level: 3,
        bullets: ["Banks & NBFCs", "Infrastructure Funds", "Development Finance Institutions", "Private Equity Investors", "Green Bond Issuers"],
      },
      {
        heading: "Why Choose Sunce",
        level: 3,
        bullets: ["ISO 9001 certified", "3150 MW+ project exposure", "Independent & unbiased reporting", "On-ground site presence", "Timely milestone reporting"],
      },
      {
        heading: "Scope Coverage",
        level: 3,
        bullets: ["Pre-financial close due diligence", "Financial term review", "Construction monitoring", "Commissioning certification"],
      },
      {
        heading: "LIE Services — Key Deliverables",
        paragraphs: [
          "Sunce's LIE services protect lender interests by providing independent technical and financial term oversight across the project lifecycle.",
        ],
        bullets: [
          "Technical Due Diligence — Pre-financial-close review of project design, equipment specs, EPC contracts, and energy yield assessments.",
          "Construction Monitoring — Periodic site visits and progress reports verifying construction quality, schedule adherence, and contract compliance.",
          "Contract & Procurement Review — Independent review of EPC, O&M, and supply contracts to identify technical risks and protect lender interests.",
          "Financial Terms Review — Review of loan covenants, drawdown conditions, DSRA requirements, debt service ratios, and lender security package.",
          "Energy Yield & Financial Model — Assessment of P50/P90 energy estimates, tariff assumptions, financial model inputs, and IRR/DSCR deviation analysis.",
          "Commissioning Certification — Independent verification of testing and commissioning procedures before drawdown of final loan tranches.",
        ],
      },
      {
        heading: "Our Major Projects (Design, PMC & LIE)",
        paragraphs: ["Projects executed / supported under our Design Engineering, PMC, and LIE service lines:"],
        bullets: [
          "Regency Power Infra Pvt. Ltd. — 320 MWp, Maharashtra — PMC",
          "Madhav Solar Energy Ltd. — 164.4 MW / 82.2 MWp, India — PMC",
          "AmpIN Energy — 500 MW, India — PMC",
          "Aditya Birla — Juna Savar — 90 x 2 MW, India — PMC",
          "Skymax Infra Power Ltd. — 75 MW / 95 MWp, India — PMC",
          "Harshnil Powercon Pvt. Ltd. — 19 MW / 24.7 MWp, India — LIE",
          "NTPC Bikaner (Substation) — 945 MW – 400 kV, Rajasthan — PMC",
          "NTPC Barethi (Substation) — 630 MW – 400 kV, Madhya Pradesh — LIE",
          "Centurian — 8 MW, Lusaka, Zambia — PMC",
        ],
      },
      {
        heading: "Leadership Team",
        paragraphs: ["One Team. Diverse Expertise. Stronger Energy Solutions."],
        bullets: [
          "Ajeet Mishra, Founder & CEO — 16+ years of experience in solar, business development, design & engineering. Led 100MW+ rooftop and 1GW+ ground-mount solar projects.",
          "Divy Tiwari, Founder & COO — 14+ years of experience in solar project execution and site management. Expertise in operations and large-scale project delivery.",
          "Vedansh Shrivastava, Founder & CTO — 22+ years of experience in solar technology, O&M and inverter engineering. Experienced in managing 500MW+ solar projects.",
        ],
      },
      {
        heading: "Our Happy Clients",
        paragraphs: [
          "Trusted by leading names across India's solar, energy, and infrastructure finance sector: Indian Oil, LMRC, NTPC, EESL, GAIL, Indian Railway, ONGC, Asahi India, Military Engineering Services, Walmart, Azure Power, Radiance Energy, Hero Future Energies, Fortum, Amplus Solar, AMP, Suryaday, Hellios, Mecamidi HPP, Oneindig, Belectric, Safety Controls & Devices, NGSL, Knight Frank, Tata Power, Voltas, LSI Financial Services, Sprng Energy, Regency Group, Harshnil Powercon, Madhav Solar Energy, Skymax Infrapower Limited, Power Grid, Jakson, AIS, CleanMax, Fourth Partner Energy, Hinduja Renewables, Candi Solar, Vikram Solar, BluPine Energy, Teqo by Mahindra and AmpIn Energy.",
        ],
      },
      {
        heading: "Sunce Presence",
        paragraphs: [
          "Jammu, Ludhiana, Chandigarh, Haridwar, NCR (Delhi), Jaipur, Allahabad, Varanasi, Tezpur, Dibrugarh, Kokrajhar, Gandhinagar, Mumbai, Nanded, Nagpur, Lara, Darlipali, Talcher, Kolkata, Hyderabad and Bengaluru. Make in India.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Sunce Renewables Private Ltd., D-98, Block D, Sector 80, Noida (U.P.) - 201305",
          `Phone: ${PROJECTS_PHONE_DISPLAY}`,
          "Email: info@suncerenewable.com, vedansh@suncerenewable.com, ajeet@suncerenewable.com, divy@suncerenewable.com",
          "Web: www.suncerenewable.com",
          "Imagination — Innovation — Integration — Implementation. Proudly Indian. Noida, India.",
        ],
      },
    ],
    faqs: [
      {
        q: "What service lines does Sunce offer?",
        a: "Solar & Substation Design Engineering, Transmission Line (TL) Design Engineering, Solar Project Management Consultancy (PMC), Engineering, Procurement & Construction (EPC), and Lender's Independent Engineering (LIE).",
      },
      {
        q: "Who uses Sunce's LIE services?",
        a: "Banks & NBFCs, infrastructure funds, development finance institutions, private equity investors and green bond issuers financing solar power projects.",
      },
      {
        q: "What voltage levels do you design substations and transmission lines for?",
        a: "We design 220 kV / 400 kV AIS & GIS substations and overhead transmission lines from 66 kV to 765 kV, as per IS 802 / IEC 60826 and CEA regulations.",
      },
      {
        q: "At which stages of a solar project do you provide PMC?",
        a: "Across all four phases: pre-planning, planning & development, implementation & construction, and operation & asset management, from site assessment to commissioning oversight and handover.",
      },
      {
        q: "Which design tools and standards do you use?",
        a: "AutoCAD, ETAP, PVsyst, STAAD.Pro, PLS-CADD and REVIT (BIM), with designs as per IEC 62109, IEC 61724, IS 1554, IS 802, IEC 60826, IEC 61850 and CEA regulations.",
      },
    ],
  },
  {
    slug: "epc",
    name: "EPC",
    title: "Solar EPC Services in India — Rooftop to Utility Scale",
    description:
      "IS / IEC compliant solar EPC: engineering, procurement and construction for 1 MW rooftops to 500 MW+ ground-mount plants and substations. ISO 9001 certified.",
    h1: "Solar EPC Services",
    kicker: "Engineering · Procurement · Construction",
    intro: [
      "Sunce Renewables delivers solar projects end to end under one EPC contract — engineering and design, procurement and supply chain, and construction through to testing, commissioning and handover.",
      "We are ISO 9001 certified and work to IS / IEC standards on rooftop, ground-mount and substation scopes, from 1 MW rooftops to 500 MW+ utility-scale projects across India.",
    ],
    keywords: [
      "solar EPC company in India",
      "solar EPC",
      "solar EPC services",
      "utility scale solar EPC",
      "rooftop solar EPC",
      "solar plant construction company",
      "substation EPC",
    ],
    serviceType: "Solar engineering, procurement and construction (EPC)",
    areaServed: ["India"],
    phones: [PROJECTS_PHONE],
    whatsappHref: PROJECTS_WHATSAPP_HREF,
    cta: {
      title: "Planning a solar plant?",
      text: "Share your site, capacity and timeline — our EPC team will plan the scope, schedule and budget with you.",
    },
    image: "/sunce4.jpg",
    gallery: [
      { src: "/services/photos/execution-site.jpg", alt: "Solar project construction with mounting structures and module rows" },
      { src: "/sunce4.jpg", alt: "Sunce technicians installing rooftop solar modules" },
      { src: "/sunce1.jpeg", alt: "Ground-mounted utility-scale solar plant" },
    ],
    highlights: [
      "ISO 9001 Certified — Accredited quality management system",
      "1 MW to 500 MW+ — Rooftop and ground-mount projects",
      "Substations up to 400 kV — Switchyard and evacuation scope",
      "Single Contract — One team from design to commissioning",
    ],
    sections: [
      {
        heading: "EPC — Scope & Capabilities",
        paragraphs: ["IS / IEC standard compliant EPC delivery for utility-scale solar plants — from 1 MW rooftops to 500 MW+ ground-mount projects."],
      },
      {
        heading: "Engineering & Design Scope",
        level: 3,
        bullets: [
          "Solar plant layout, civil & structural design",
          "DC & AC electrical SLD, cable sizing (ETAP/AutoCAD)",
          "MMS (fixed-tilt & tracker) design",
          "Substation (33/132/220/400 kV) design package",
          "PVsyst energy yield & DPR preparation",
          "Earthing & lightning protection (IEEE 80 / IS 3043)",
        ],
      },
      {
        heading: "Procurement & Supply Chain",
        level: 3,
        bullets: [
          "Vendor qualification, RFQ, techno-commercial evaluation",
          "Module, inverter, MMS & BOS procurement",
          "Logistics, insurance & customs coordination",
          "Expediting, inspection & factory acceptance test (FAT)",
          "Contract management & vendor performance tracking",
        ],
      },
      {
        heading: "Construction Execution",
        level: 3,
        bullets: [
          "Site grading, piling, fencing & access road construction",
          "MMS erection, module mounting & stringing",
          "Inverter, transformer & switchgear installation",
          "HT/LT cable laying, earthing & SCADA installation",
          "Substation erection & switchyard commissioning",
        ],
      },
      {
        heading: "Key Deliverables",
        level: 3,
        bullets: [
          "Complete DPR, construction drawings & BOQ",
          "Procurement schedules & vendor contracts",
          "Progress reports & milestone certificates",
          "SAT / PAT reports & commissioning certificates",
          "As-built documentation & O&M handover package",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Sunce Renewables Private Ltd., D-98, Block D, Sector 80, Noida (U.P.) - 201305",
          `Phone: ${PROJECTS_PHONE_DISPLAY}`,
          "Email: info@suncerenewable.com",
          "Web: www.suncerenewable.com",
        ],
      },
    ],
    faqs: [
      {
        q: "What does your EPC scope cover?",
        a: "IS / IEC compliant EPC delivery for utility-scale solar plants, from 1 MW rooftops to 500 MW+ ground-mount projects: engineering & design, procurement & supply chain, construction execution, testing and commissioning, and O&M handover.",
      },
      {
        q: "Do you also design and manage projects without EPC?",
        a: "Yes. Design engineering, project management consultancy (PMC) and Lender's Independent Engineering are available as separate services on our Design & PMC page.",
      },
    ],
  },
  {
    slug: "iot-scada",
    name: "IoT & SCADA",
    title: "IoT & SCADA Solar Plant Monitoring Services",
    description:
      "SCADA and IoT-based remote monitoring for solar plants — inverter and string-level data, alerts and dashboards using Sunce's own SNet devices.",
    h1: "IoT & SCADA Monitoring",
    kicker: "SCADA · String Monitoring · SNet Devices",
    intro: [
      "You can't fix a fault you don't know about. Sunce Renewables sets up SCADA and IoT-based monitoring for solar plants using our own SNet string monitoring boxes, LoRa modules and IoT gateways, giving you inverter and string-level visibility from anywhere.",
      "Real-time dashboards, automated alerts and analytics flag under-performing strings and inverters early — instead of weeks later in the energy bill.",
    ],
    keywords: [
      "SCADA monitoring solar plant",
      "solar plant remote monitoring",
      "IoT solar monitoring",
      "solar string monitoring",
    ],
    serviceType: "Solar plant SCADA and IoT monitoring",
    areaServed: ["India"],
    cta: {
      title: "Want full visibility of your solar plant?",
      text: "Tell us your plant size and inverter make — we will suggest the right SNet devices and SCADA setup for real-time monitoring.",
    },
    image: "/sunce2.jpg",
    gallery: [
      { src: "/SNet String Monitoring Box.webp", alt: "SNet string monitoring box for solar plant monitoring" },
      { src: "/sunce2.jpg", alt: "Solar plant monitored with Sunce IoT and SCADA" },
      { src: "/services/photos/inverter-data-logging-site.jpg", alt: "Engineer checking an inverter data logger on site" },
    ],
    highlights: [
      "Inverter & string-level data",
      "Real-time alerts",
      "LoRa, RS485 & 4G",
      "Retrofit for existing plants",
      "Made-in-India hardware",
      "SCADA / RTU engineering",
    ],
    sections: [
      {
        heading: "What you can monitor",
        bullets: [
          "Inverter status, alarms and generation",
          "String currents through SNet string monitoring devices",
          "Weather station and irradiance data",
          "Energy meters and grid parameters",
          "Automatic alerts on under-performance and faults",
        ],
      },
      {
        heading: "Our SNet monitoring hardware",
        bullets: [
          "SNet String Monitoring Box — Indian-made string monitoring with LoRa technology",
          "SNet Portable String Monitoring Device — monitor and optimise plant performance",
          "SNet LoRa — reliable wireless data acquisition and transmission",
          "SNet IoT Gateway — real-time data from site to dashboard",
          "SNet RS485 to Ethernet Convertor — industrial protocol conversion",
        ],
      },
      {
        heading: "SCADA & protection engineering",
        paragraphs: [
          "For utility-scale plants and substations we design SCADA / RTU architecture, communication networks (IEC 61850 / DNP3), protection relay settings and inter-tripping schemes as part of our design engineering services.",
        ],
      },
      {
        heading: "Monitoring-led maintenance",
        paragraphs: [
          "Combined with our O&M teams, monitoring data turns maintenance from reactive to planned: faults are flagged automatically and field visits go straight to the string or inverter that needs attention.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can monitoring be added to an existing plant?",
        a: "Yes. SNet devices are designed for retrofit installation in existing combiner boxes and communicate over LoRa, RS485 or 4G.",
      },
      {
        q: "Do I need a separate SCADA vendor?",
        a: "No. We supply the monitoring hardware, set up the data link and dashboards, and can integrate inverter, string, weather and meter data in one place.",
      },
    ],
  },
];

export const getCoreService = (slug: string) => CORE_SERVICES.find((s) => s.slug === slug);
