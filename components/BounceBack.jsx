import Link from "next/link";
import { motion } from "framer-motion";
import SectionSticker from "@/components/SectionSticker";
import TextScatter from "@/components/TextScatter";
import { HOME_COPY, SITE } from "@/data/siteContent";

const DISCIPLINES = ["Strategy", "Writing", "Design", "Production", "Performance"];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

/**
 * Why clients work with us + closing CTA — second dark band.
 * (File name kept; the old "Bounce Back" headline was replaced with client copy.)
 */
export default function BounceBack() {
  return (
    <section
      id="retention"
      className="band-dark bounce-back flex items-center justify-center"
      aria-labelledby="bounce-heading"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-20 text-center md:px-8 md:py-28">
        <motion.div {...reveal(0)} className="mb-5">
          <SectionSticker center>Why clients work with us</SectionSticker>
        </motion.div>

        <motion.div {...reveal(0.06)} className="relative w-full">
          <TextScatter
            text="One team. Every step."
            as="h2"
            id="bounce-heading"
            velocity={180}
            rotation={70}
            scale={1.04}
            returnAfter={0.2}
            duration={2}
            className="font-display text-[clamp(2.3rem,8.4vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--stelora-cream)]"
          />
        </motion.div>

        <motion.p
          {...reveal(0.14)}
          className="mt-6 max-w-2xl font-body text-[0.95rem] leading-relaxed text-[rgba(255,244,224,0.74)] md:text-[1.02rem]"
        >
          {HOME_COPY.whyClients}
        </motion.p>

        <motion.ul
          {...reveal(0.2)}
          className="mt-8 flex flex-wrap justify-center gap-x-2 gap-y-3"
          aria-label="Disciplines under one roof"
        >
          {DISCIPLINES.map((d, i) => (
            <li key={d} className="bounce-back__disc">
              <span className="bounce-back__disc-n">{String(i + 1).padStart(2, "0")}</span>
              {d}
            </li>
          ))}
        </motion.ul>

        <motion.div {...reveal(0.3)} className="bounce-back__cta">
          <span className="bounce-back__rule" aria-hidden />
          <p className="bounce-back__cta-title">{HOME_COPY.closingTitle}</p>
          <p className="bounce-back__cta-body">{HOME_COPY.closingBody}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn-pill btn-pill-gold px-7 py-3.5 text-[0.7rem]">
              <span>{HOME_COPY.closingCta}</span>
              <span aria-hidden>↗</span>
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="btn-pill bounce-back__ghost px-6 py-3.5 text-[0.7rem]"
            >
              <span>{SITE.email}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
