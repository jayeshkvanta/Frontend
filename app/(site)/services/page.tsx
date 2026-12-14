import type { Metadata } from "next";
import HubPage from "../../components/seo/HubPage";
import { pageMetadata } from "../../lib/seo";
import { serviceUrl } from "../../lib/seo-pages/services";
import { CORE_SERVICES } from "../../lib/seo-pages/core-services";

export const metadata: Metadata = pageMetadata({
  title: "Our Services: Inverter, Design & PMC, EPC, SCADA",
  description:
    "Sunce Renewables services: solar inverter repair, AMC & O&M; solar and substation design & PMC; solar EPC; and IoT & SCADA plant monitoring.",
  path: "/services",
  keywords: [
    "solar inverter services",
    "solar EPC and PMC services",
    "solar design engineering",
    "solar SCADA monitoring",
    "solar inverter repair and maintenance",
    "solar energy system service provider",
    "solar equipment repair company",
  ],
});

export default function ServicesPage() {
  return (
    <HubPage
      kicker="What We Do"
      h1="Our Services"
      intro="Four service lines, one expert partner — from inverter repair and plant O&M to design engineering, project management, EPC and real-time monitoring."
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]}
      cards={CORE_SERVICES.map((c) => ({ title: c.name, text: c.description, href: serviceUrl(c.slug) }))}
    />
  );
}
