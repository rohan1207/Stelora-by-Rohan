import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionSticker from "@/components/SectionSticker";
import { SELECTED_CASES, SELECTED_CASES_COPY } from "@/data/selectedCases";

const TOTAL = SELECTED_CASES.length;

function useStacking() {
  const [stack, setStack] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 820px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setStack(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);
  return stack;
}

function CaseCard({ item, index, progress, stack }) {
  const settle = 1 - (TOTAL - 1 - index) * 0.035;
  const scale = useTransform(progress, [index / TOTAL, 1], [1, settle]);
  const dim = useTransform(progress, [index / TOTAL, 1], [0, index === TOTAL - 1 ? 0 : 0.18]);

  return (
    <div className="sc-slot" style={{ "--i": index }}>
      <motion.article
        className={`sc-card sc-card--${item.theme}`}
        style={stack ? { scale } : undefined}
        aria-labelledby={`sc-${item.slug}`}
      >
        <div className="sc-card__body">
          <div className="sc-card__meta">
            <span className="sc-card__count">
              {String(index + 1).padStart(2, "0")}
              <span> / {String(TOTAL).padStart(2, "0")}</span>
            </span>
            <span className="sc-card__pill">{item.sector}</span>
            <span className="sc-card__type">{item.type}</span>
          </div>

          <h3 id={`sc-${item.slug}`} className="sc-card__client">
            {item.client}
          </h3>
          <p className="sc-card__title">{item.title}</p>

          <dl className="sc-card__brief">
            <div>
              <dt>The challenge</dt>
              <dd>{item.challenge}</dd>
            </div>
            <div>
              <dt>Our approach</dt>
              <dd>{item.approach}</dd>
            </div>
          </dl>

          <Link href={`/case-studies/${item.slug}`} className="sc-card__cta">
            <span>Read the case study</span>
            <span className="sc-card__arrow" aria-hidden>
              →
            </span>
          </Link>
        </div>

        <Link
          href={`/case-studies/${item.slug}`}
          className="sc-card__visual"
          tabIndex={-1}
          aria-hidden
        >
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image} alt="" loading="lazy" draggable={false} />
          ) : (
            <span className="sc-poster">
              {item.poster.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          )}
          <span className="sc-vf sc-vf--tl" />
          <span className="sc-vf sc-vf--tr" />
          <span className="sc-vf sc-vf--bl" />
          <span className="sc-vf sc-vf--br" />
          <span className="sc-card__focus">
            <span className="sc-card__dot" />
            In focus · {item.client}
          </span>
        </Link>

        {stack ? <motion.span className="sc-card__shade" style={{ opacity: dim }} aria-hidden /> : null}
      </motion.article>
    </div>
  );
}

/**
 * Selected case studies as a sticky stack — each brief slides over the last,
 * which settles back like a print on the pile.
 */
export default function SelectedCases() {
  const stackRef = useRef(null);
  const stack = useStacking();
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section id="cases" className="selected-cases" aria-labelledby="sc-heading">
      <div className="sc-inner">
        <header className="sc-head">
          <SectionSticker>{SELECTED_CASES_COPY.kicker}</SectionSticker>
          <h2 id="sc-heading" className="stelora-heading stelora-heading--lg">
            {SELECTED_CASES_COPY.titleBefore}{" "}
            <em className="sc-head__accent">{SELECTED_CASES_COPY.titleAccent}</em>
          </h2>
          <div className="sc-head__row">
            <p className="stelora-lede sc-head__lede">{SELECTED_CASES_COPY.body}</p>
            <Link href="/case-studies" className="btn-pill btn-pill-outline sc-head__all px-7 py-3.5 text-[0.7rem]">
              All case studies
            </Link>
          </div>
        </header>

        <div ref={stackRef} className="sc-stack">
          {SELECTED_CASES.map((item, i) => (
            <CaseCard key={item.slug} item={item} index={i} progress={scrollYProgress} stack={stack} />
          ))}
        </div>
      </div>
    </section>
  );
}
