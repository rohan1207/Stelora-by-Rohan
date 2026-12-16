import PageShell from "@/components/PageShell";
import ServicesPassageHero from "@/components/ServicesPassageHero";
import ServicesShowcase from "@/components/ServicesShowcase";
import { SEO } from "@/data/siteContent";

export default function ServicesPage() {
  return (
    <PageShell bare title={SEO.services.title} description={SEO.services.description}>
      <ServicesPassageHero />
      <ServicesShowcase />
    </PageShell>
  );
}
