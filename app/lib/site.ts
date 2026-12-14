// Canonical host is www — the apex domain redirects to www (keep that redirect
// permanent, 308, in Vercel → Domains), so every
// canonical / sitemap / og:url / JSON-LD URL must use the www host or Google
// treats the www pages as "alternate pages with proper canonical tag".
export const SITE_URL = "https://www.suncerenewable.com";
export const SITE_NAME = "Sunce Renewables";
export const SITE_LOCALE = "en_IN";

// Keep name / address / phone identical everywhere (footer, contact page,
// schema) — consistent NAP data is a local-SEO ranking signal.
export const PHONE = "+91-9540263987";
export const PHONE_ALT = "+91-9354299513";
export const PHONE_HREF = "tel:+919540263987";
export const WHATSAPP_HREF = "https://wa.me/916392189472";
export const EMAIL = "info@suncerenewable.com";

// The Design & PMC and EPC pages show only this number (calls and WhatsApp).
export const PROJECTS_PHONE = "+91-8800432445";
export const PROJECTS_PHONE_DISPLAY = "+91 8800432445";
export const PROJECTS_WHATSAPP_NUMBER = "918800432445";
export const PROJECTS_WHATSAPP_HREF = `https://wa.me/${PROJECTS_WHATSAPP_NUMBER}`;
export const PROJECT_SERVICE_PATHS = ["/services/design-pmc", "/services/epc"];
export const isProjectServicePath = (path?: string | null) =>
  !!path && PROJECT_SERVICE_PATHS.some((p) => path === p || path.startsWith(`${p}/`));

export const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "B-203, Sector 63A",
  addressLocality: "Noida",
  addressRegion: "Uttar Pradesh",
  postalCode: "201307",
  addressCountry: "IN",
} as const;

export const AREAS_SERVED = [
  "Noida",
  "Greater Noida",
  "Greater Noida West",
  "Ghaziabad",
  "Delhi",
  "Gurugram",
  "Faridabad",
  "Lucknow",
  "India",
];

export const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["Sunce Renewables Pvt. Ltd.", "Sunce Renewable", "Sunce"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.jpg`,
      foundingDate: "2017",
      email: EMAIL,
      description:
        "Sunce Renewables is an ISO 9001 certified, Noida based solar energy company with four service lines: solar inverter repair, AMC and O&M; solar, substation and transmission line design with PMC and Lender's Independent Engineering; solar EPC; and IoT & SCADA plant monitoring across India.",
      knowsAbout: [
        "Solar inverter repair",
        "Solar plant operation and maintenance",
        "Solar plant design engineering",
        "Substation design",
        "Transmission line design",
        "Solar EPC",
        "Project management consultancy",
        "Lender's Independent Engineering",
        "SCADA monitoring",
        "IoT solar monitoring",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Sunce Renewables Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Solar Inverter Repair", url: `${SITE_URL}/services/solar-inverter` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Design & PMC", url: `${SITE_URL}/services/design-pmc` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Solar EPC", url: `${SITE_URL}/services/epc` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IoT & SCADA Monitoring", url: `${SITE_URL}/services/iot-scada` } },
        ],
      },
      address: ADDRESS,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: PHONE,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-6361991349",
          contactType: "technical support",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
      ],
      sameAs: [],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "Solar inverter services, solar & substation design & PMC, solar EPC, IoT & SCADA monitoring and SNet monitoring products in Noida and across India.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": ["LocalBusiness", "ElectronicsRepairShop"],
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      image: `${SITE_URL}/hero.webp`,
      logo: `${SITE_URL}/logo.jpg`,
      url: SITE_URL,
      telephone: PHONE,
      email: EMAIL,
      priceRange: "₹₹",
      description:
        "Solar inverter repair and service centre in Noida — on-grid, off-grid, hybrid, string and central inverter repair, PCB repair, AMC and solar plant maintenance for Delhi NCR and pan India.",
      address: ADDRESS,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.6206,
        longitude: 77.3855,
      },
      hasMap: "https://www.google.com/maps/search/?api=1&query=Sunce+Renewables+Sector+63A+Noida",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "18:30",
      },
      areaServed: AREAS_SERVED.map((name) =>
        name === "India"
          ? { "@type": "Country", name }
          : { "@type": "City", name }
      ),
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ],
} as const;
