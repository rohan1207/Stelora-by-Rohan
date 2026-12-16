import PageShell from "@/components/PageShell";
import CaseStudiesPageView from "@/components/CaseStudiesPage";
import { SEO } from "@/data/siteContent";

export default function CaseStudiesPage() {
  return (
    <PageShell bare title={SEO.caseStudies.title} description={SEO.caseStudies.description}>
      <CaseStudiesPageView />
    </PageShell>
  );
}
