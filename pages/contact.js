import PageShell from "@/components/PageShell";
import ContactDesk from "@/components/ContactDesk";
import { SEO } from "@/data/siteContent";

export default function ContactPage() {
  return (
    <PageShell bare title={SEO.contact.title} description={SEO.contact.description}>
      <ContactDesk />
    </PageShell>
  );
}
