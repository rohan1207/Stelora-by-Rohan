import PageShell from "@/components/PageShell";
import AboutHero from "@/components/AboutHero";
import AboutStudioBento from "@/components/AboutStudioBento";
import AboutProcessCTA from "@/components/AboutProcessCTA";
import TeamSolarSystem from "@/components/TeamSolarSystem";
import AboutStory from "@/components/AboutStory";
import { SEO } from "@/data/siteContent";

export default function AboutPage() {
  return (
    <PageShell bare title={SEO.about.title} description={SEO.about.description}>
      <AboutHero />
      <AboutStudioBento />
      <TeamSolarSystem />
      <AboutStory />
      <AboutProcessCTA />
    </PageShell>
  );
}
