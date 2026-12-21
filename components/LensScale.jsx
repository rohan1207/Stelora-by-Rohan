import { useEffect, useRef, useState } from "react";

/** Home chapters, paired with focus distances on a lens barrel (far → close). */
const CHAPTERS = [
  { id: "top", label: "Studio", mark: "∞" },
  { id: "about", label: "Founder", mark: "10" },
  { id: "signals", label: "Process", mark: "5" },
  { id: "focus", label: "Promise", mark: "3" },
  { id: "services", label: "Services", mark: "2" },
  { id: "performance", label: "Performance", mark: "1.5" },
  { id: "cases", label: "Case studies", mark: "1.2" },
  { id: "work", label: "Work desk", mark: "1" },
  { id: "creatives", label: "Creatives", mark: "0.9" },
  { id: "carousels", label: "Carousels", mark: "0.8" },
  { id: "lift", label: "Play", mark: "0.7" },
  { id: "mix", label: "Your mix", mark: "0.6" },
  { id: "faq", label: "FAQ", mark: "0.45" },
  { id: "retention", label: "Let's talk", mark: "0.3" },
];

/**
 * Fixed scroll navigator styled as a lens focus scale. The current chapter is
 * printed on the barrel and snaps into focus; hover to read every chapter.
 */
export default function LensScale() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      rafRef.current = 0;
      const line = window.innerHeight * 0.4;
      let idx = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
      const footer = document.getElementById("contact");
      const nearEnd = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.55 : false;
      setShown(window.scrollY > window.innerHeight * 0.6 && !nearEnd);
    };
    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = window.__steloraLenis;
    if (lenis) lenis.scrollTo(el, { offset: id === "top" ? 0 : -72 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className={`lens-scale${shown ? " is-shown" : ""}`} aria-label="Home page chapters">
      <span key={CHAPTERS[active].id} className="lens-scale__now" aria-hidden>
        {CHAPTERS[active].label}
      </span>
      <ol className="lens-scale__list">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={`lens-scale__row${i === active ? " is-active" : ""}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(c.id)}
            >
              <span className="lens-scale__label">{c.label}</span>
              <span className="lens-scale__tick" aria-hidden />
              <span className="lens-scale__mark" aria-hidden>
                {c.mark}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <span className="lens-scale__unit" aria-hidden>
        m
      </span>
    </nav>
  );
}
