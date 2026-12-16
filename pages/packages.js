import PageShell from "@/components/PageShell";
import PackagesPageView from "@/components/PackagesPage";
import { SEO } from "@/data/siteContent";

export default function PackagesPage() {
  return (
    <PageShell bare title={SEO.packages.title} description={SEO.packages.description}>
      <PackagesPageView />
    </PageShell>
  );
}
