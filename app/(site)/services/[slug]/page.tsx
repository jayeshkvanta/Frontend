import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingTemplate from "../../../components/seo/LandingTemplate";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "../../../lib/seo";
import { blogLinks, brandLinks, locationLinks, serviceLinks } from "../../../lib/seo-pages/links";
import { SERVICES, getService, serviceUrl } from "../../../lib/seo-pages/services";
import { CORE_SERVICES, getCoreService } from "../../../lib/seo-pages/core-services";

const coreLinks = (exclude: string) => ({
  title: "Our Services",
  links: CORE_SERVICES.filter((c) => c.slug !== exclude).map((c) => ({ label: c.name, href: serviceUrl(c.slug) })),
});

type Props = { params: Promise<{ slug: string }> };

type Photo = { src: string; alt: string; fit?: "contain" };

/** First image of the carousel beside the H1, different on every service page. */
const HERO_PHOTO: Record<string, Photo> = {
  "solar-inverter": { src: "/findmoreaboutus.webp", alt: "Sunce technicians repairing a central solar inverter at the Noida workshop" },
  "design-pmc": { src: "/sunce1.jpeg", alt: "Utility-scale ground-mounted solar plant" },
  epc: { src: "/sunce4.jpg", alt: "Technicians installing rooftop solar modules" },
  "iot-scada": { src: "/sunce2.jpg", alt: "Technician checking string inverters on site" },
  "solar-inverter-maintenance-amc": { src: "/services/photos/inverter-pcb-testing.jpg", alt: "Technician testing a solar inverter power board at the Sunce workshop" },
  "solar-inverter-pcb-repair": { src: "/4.webp", alt: "Sunce technicians repairing solar inverter PCBs at the workshop" },
  "on-grid-solar-inverter-repair": { src: "/services/photos/inverter-brands-lineup.jpg", alt: "Solar inverters from multiple brands repaired by Sunce" },
  "off-grid-solar-inverter-repair": { src: "/services/photos/inverter-relay-board.jpg", alt: "Relay circuit on a solar inverter control board" },
  "hybrid-solar-inverter-repair": { src: "/services/photos/inverter-imported-unit.jpg", alt: "Imported solar inverter on the repair bench" },
  "string-and-central-inverter-repair": { src: "/design.png.webp", alt: "Central solar inverter cabinets on a rooftop plant", fit: "contain" },
  "commercial-industrial-solar-inverter-repair": { src: "/about-meeting.png", alt: "Planning a service programme with a commercial solar plant owner" },
  "solar-inverter-troubleshooting": { src: "/services/photos/inverter-data-logging-site.jpg", alt: "Engineer checking an inverter data logger on site" },
  "solar-inverter-testing-commissioning": { src: "/services/photos/execution-site.jpg", alt: "Solar project construction with mounting structures and module rows" },
  "solar-inverter-replacement": { src: "/services/photos/inverter-pcb-testing.jpg", alt: "Technician testing a solar inverter power board at the Sunce workshop" },
  "solar-plant-operation-maintenance": { src: "/hero.webp", alt: "Ground-mounted solar plant kept in good condition" },
  "solar-panel-repair": { src: "/sunce4.jpg", alt: "Technicians working on rooftop solar panels" },
  "scada-solar-monitoring": { src: "/SNet String Monitoring Box.webp", alt: "SNet string monitoring box for solar plant SCADA", fit: "contain" },
};
const heroFor = (slug: string) => HERO_PHOTO[slug];

export const dynamicParams = false;

export function generateStaticParams() {
  return [...CORE_SERVICES, ...SERVICES].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getCoreService(slug) ?? getService(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: serviceUrl(page.slug),
    keywords: page.keywords,
    image: page.image,
    imageAlt: page.h1,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = getCoreService(slug) ?? getService(slug);
  if (!page) notFound();
  const isCore = Boolean(getCoreService(slug));
  const path = serviceUrl(page.slug);

  return (
    <LandingTemplate
      kicker={page.kicker}
      h1={page.h1}
      intro={page.intro}
      highlights={page.highlights}
      sections={page.sections}
      faqs={page.faqs}
      phones={page.phones}
      cta={page.cta}
      heroImage={heroFor(page.slug)}
      gallery={page.gallery}
      whatsappHref={page.whatsappHref}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: page.name, path },
      ]}
      related={
        isCore
          ? [coreLinks(page.slug), ...(page.slug === "solar-inverter" ? [{ ...serviceLinks(undefined, 12), title: "Inverter Services" }, brandLinks(undefined, 8)] : [])]
          : [serviceLinks(page.slug, 12), locationLinks(), brandLinks(undefined, 8), blogLinks(undefined, 4)]
      }
      jsonLd={[
        serviceJsonLd({
          name: page.name,
          description: page.description,
          path,
          serviceType: page.serviceType,
          areaServed: page.areaServed,
          provider: isCore && page.slug !== "solar-inverter" ? "organization" : "localbusiness",
        }),
        faqJsonLd(page.faqs),
      ]}
    />
  );
}
