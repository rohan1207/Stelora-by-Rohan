import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import SectionSticker from "@/components/SectionSticker";
import { CONTACT_SHEET_COPY, CONTACT_SHEET_FRAMES } from "@/data/contactSheet";

const AUTO_MS = 3600;
const STRIPS = [CONTACT_SHEET_FRAMES.slice(0, 4), CONTACT_SHEET_FRAMES.slice(4, 8)];

/** Hand-drawn grease-pencil loop — redrawn each time a frame is picked. */
function GreaseCircle() {
  return (
    <svg className="cs-grease" viewBox="0 0 200 160" preserveAspectRatio="none" aria-hidden>
      <motion.path
        d="M28 30 C 70 6, 150 8, 182 40 C 204 72, 186 132, 120 148 C 60 160, 12 128, 10 86 C 8 52, 30 26, 76 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

function Strip({ frames, activeId, onPick, stripNo }) {
  return (
    <div className="cs-strip">
      <div className="cs-strip__edge" aria-hidden>
        <span>STELORA 400</span>
        <span>▸ {stripNo}A</span>
        <span>SAFETY FILM</span>
        <span>▸ {stripNo}B</span>
      </div>
      <ul className="cs-strip__frames">
        {frames.map((f) => {
          const active = f.id === activeId;
          return (
            <li key={f.id}>
              <button
                type="button"
                className={`cs-frame${active ? " is-active" : ""}`}
                aria-pressed={active}
                aria-label={`Frame ${f.frame}: ${f.title}`}
                onMouseEnter={() => onPick(f.id)}
                onFocus={() => onPick(f.id)}
                onClick={() => onPick(f.id)}
              >
                <span className="cs-frame__img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.image} alt="" loading="lazy" draggable={false} />
                </span>
                <span className="cs-frame__no">{f.frame}</span>
                <span className="cs-frame__label">{f.title}</span>
                {active ? <GreaseCircle key={`g-${f.id}`} /> : null}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="cs-strip__edge cs-strip__edge--bottom" aria-hidden>
        <span>{frames[0].frame}</span>
        <span>▸</span>
        <span>{frames[frames.length - 1].frame}</span>
        <span>PUNE · IN</span>
      </div>
    </div>
  );
}

/**
 * Services as a photographer's contact sheet: frames develop on hover,
 * the editor circles the pick, and a loupe shows the detail.
 */
export default function ContactSheet() {
  const [activeId, setActiveId] = useState(CONTACT_SHEET_FRAMES[0].id);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);

  const active = CONTACT_SHEET_FRAMES.find((f) => f.id === activeId) || CONTACT_SHEET_FRAMES[0];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-advance until the visitor picks a frame themselves
  useEffect(() => {
    if (touched || !visible) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return undefined;
    const t = window.setInterval(() => {
      setActiveId((id) => {
        const i = CONTACT_SHEET_FRAMES.findIndex((f) => f.id === id);
        return CONTACT_SHEET_FRAMES[(i + 1) % CONTACT_SHEET_FRAMES.length].id;
      });
    }, AUTO_MS);
    return () => window.clearInterval(t);
  }, [touched, visible]);

  const pick = (id) => {
    setTouched(true);
    setActiveId(id);
  };

  return (
    <section ref={rootRef} id="services" className="contact-sheet" aria-labelledby="cs-heading">
      <div className="cs-inner">
        <header className="cs-head">
          <SectionSticker>{CONTACT_SHEET_COPY.kicker}</SectionSticker>
          <h2 id="cs-heading" className="stelora-heading stelora-heading--lg">
            {CONTACT_SHEET_COPY.titleBefore} <em className="cs-head__accent">{CONTACT_SHEET_COPY.titleAccent}</em>
          </h2>
          <p className="stelora-lede cs-head__lede">{CONTACT_SHEET_COPY.body}</p>
        </header>

        <div className="cs-board">
          <div className="cs-sheet">
            {STRIPS.map((frames, i) => (
              <Strip key={i} frames={frames} activeId={activeId} onPick={pick} stripNo={i + 1} />
            ))}
            <span className="cs-sheet__note" aria-hidden>
              pick a frame ↗
            </span>
          </div>

          <aside className="cs-loupe" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="cs-loupe__inner"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="cs-lens" aria-hidden>
                  <span className="cs-lens__glass">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={active.image} alt="" draggable={false} />
                  </span>
                  <span className="cs-lens__ring" />
                  <span className="cs-lens__frame">Frame {active.frame}</span>
                </div>

                <h3 className="cs-loupe__title">{active.title}</h3>
                <p className="cs-loupe__summary">{active.summary}</p>

                <p className="cs-loupe__label">What we can deliver</p>
                <ul className="cs-loupe__list">
                  {active.deliver.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <p className="cs-loupe__label">Relevant work</p>
                <ul className="cs-loupe__work">
                  {active.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>

                <Link
                  href={{ pathname: "/contact", query: { interest: active.interest } }}
                  className="btn-pill btn-pill-primary cs-loupe__cta"
                >
                  <span>Discuss your requirements</span>
                  <span aria-hidden>↗</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
