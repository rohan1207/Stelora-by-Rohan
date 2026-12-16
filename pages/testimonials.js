import PageShell from "@/components/PageShell";
import TestimonialsPageView from "@/components/TestimonialsPage";
import { SEO } from "@/data/siteContent";

export default function TestimonialsPage() {
  return (
    <PageShell bare title={SEO.testimonials.title} description={SEO.testimonials.description}>
      <TestimonialsPageView />
    </PageShell>
  );
}
