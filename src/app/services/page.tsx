import PageBanner from "@/components/PageBanner";
import ServiceTabs from "@/components/ServiceTabs";
import Stats from "@/components/Stats";
import { info } from "@/data/info";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("services");

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: info.serviceDetails.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.intro,
        provider: { "@type": "Organization", name: info.name },
      },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner title="Services" />
      <ServiceTabs />
      <Stats />
    </>
  );
}