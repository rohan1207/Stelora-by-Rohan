import SectionSticker from "@/components/SectionSticker";
import TrueFocus from "@/components/TrueFocus";
import { HOME_COPY } from "@/data/siteContent";

const OUTCOMES = [
  "Clarity",
  "Stronger recognition",
  "Qualified enquiries",
  "A better digital experience",
  "A more efficient customer journey",
];

/**
 * Stelora promise — brands into focus. Deep navy band.
 */
export default function BrandFocus() {
  return (
    <section
      id="focus"
      className="band-dark brand-focus flex min-h-[56svh] items-center justify-center"
      aria-labelledby="brand-focus-heading"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-16 text-center md:px-8 md:py-20">
        <SectionSticker center className="mb-6 md:mb-8">
          Our promise
        </SectionSticker>

        <h2 id="brand-focus-heading" className="sr-only">
          We bring brands into focus
        </h2>

        <TrueFocus
          sentence="We bring brands into focus."
          manualMode={false}
          blurAmount={4.5}
          borderColor="#E8A23A"
          glowColor="rgba(232, 162, 58, 0.55)"
          animationDuration={0.55}
          pauseBetweenAnimations={0.85}
        />

        <p className="mt-9 max-w-xl font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--stelora-cream)] md:mt-11 md:text-[1.15rem]">
          {HOME_COPY.promiseTitle}
        </p>
        <p className="mt-3 max-w-xl font-body text-[0.9rem] leading-relaxed text-[rgba(255,244,224,0.72)] md:text-[0.97rem]">
          We connect creative thinking with commercial intent. From the first brief to the final
          report, our work is designed around what a brand needs next:
        </p>

        <ul className="mt-6 flex max-w-3xl flex-wrap justify-center gap-2.5" aria-label="What a brand needs next">
          {OUTCOMES.map((o) => (
            <li key={o} className="brand-focus__chip">
              {o}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
