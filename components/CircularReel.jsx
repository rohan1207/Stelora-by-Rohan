import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import ClientOnly from "@/components/ClientOnly";
import SectionSticker from "@/components/SectionSticker";
import { CREATIVE_FRAMES } from "@/data/creatives";

const CircularCarousel = dynamic(() => import("@/components/CircularCarousel"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-body text-sm text-stelora-muted">
      Loading creatives…
    </div>
  ),
});

const RING_ITEMS = [
  ...CREATIVE_FRAMES,
  {
    src: "/content/posts/carousel-1.png",
    alt: "Social carousel frame",
    title: "Carousel One",
    subtitle: "Social",
  },
  {
    src: "/content/posts/carousel-2.png",
    alt: "Social carousel frame",
    title: "Carousel Two",
    subtitle: "Social",
  },
  {
    src: "/content/posts/carousel-3.png",
    alt: "Social carousel frame",
    title: "Carousel Three",
    subtitle: "Social",
  },
  {
    src: "/content/posts/carousel-4.png",
    alt: "Social carousel frame",
    title: "Carousel Four",
    subtitle: "Social",
  },
  {
    src: "/content/posts/carousel-5.png",
    alt: "Social carousel frame",
    title: "Carousel Five",
    subtitle: "Social",
  },
  {
    src: "/content/posts/carousel-6.png",
    alt: "Social carousel frame",
    title: "Carousel Six",
    subtitle: "Social",
  },
  {
    src: "/content/reels/1.png",
    alt: "Campaign reel still",
    title: "Reel Cut",
    subtitle: "Motion",
  },
  {
    src: "/content/reels/2.png",
    alt: "Campaign reel still",
    title: "Reel Pulse",
    subtitle: "Motion",
  },
  {
    src: "/content/reels/3.png",
    alt: "Campaign reel still",
    title: "Reel Glow",
    subtitle: "Motion",
  },
];

/**
 * Creatives orbit — circular gallery of campaign frames.
 * Replaces the frames-in-motion strip on the homepage.
 */
export default function CircularReel() {
  const [cardWidth, setCardWidth] = useState(250);

  useEffect(() => {
    const sync = () => {
      const phone = window.innerWidth < 820;
      setCardWidth(phone ? Math.round(Math.min(196, window.innerWidth * 0.52)) : 250);
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return (
    <section
      id="creatives"
      data-scroll-dwell
      className="relative"
      style={{ height: "158svh" }}
      aria-labelledby="creatives-heading"
    >
      <div className="sticky top-0 flex h-[100svh] max-h-[100svh] flex-col overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-4xl shrink-0 flex-col items-center px-5 pt-8 text-center md:px-8 md:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <SectionSticker center>Creatives</SectionSticker>
          </motion.div>
          <motion.h2
            id="creatives-heading"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="stelora-heading stelora-heading--lg"
          >
            Frames in motion.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="stelora-lede stelora-lede--center max-w-md"
          >
            A selection of the campaigns, short-form videos, editorial designs and visual systems
            we have developed with our clients.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-4"
          >
            <Link href="/case-studies" className="btn-pill btn-pill-primary px-6 py-2.5 text-[0.65rem]">
              <span>View more</span>
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>

        <div className="circular-reel__stage relative z-10 min-h-0 w-full flex-1 pb-4">
          <ClientOnly
            fallback={
              <div className="flex h-full items-center justify-center font-body text-sm text-stelora-muted">
                Loading creatives…
              </div>
            }
          >
            <CircularCarousel
              items={RING_ITEMS}
              preset="cylinder"
              intro="rise"
              cardWidth={cardWidth}
              aspectRatio={0.9}
              gap={32}
              speed={11}
              captions
              fadeColor="#f4f2ec"
              cornerRadius={14}
              perspective={2600}
            />
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
