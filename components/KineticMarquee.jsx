import { useEffect, useRef } from "react";
import Link from "next/link";

const ROW_A = [
  "Social media",
  "Performance marketing",
  "Branding",
  "Websites",
  "SEO",
  "Production",
];

const ROW_B = [
  "Content strategy",
  "Meta & Google Ads",
  "Visual identity",
  "LinkedIn & B2B",
  "Launch campaigns",
  "CRM & WhatsApp journeys",
];

const BASE_SPEED = 38; // px per second
const MAX_BOOST = 900;

function Row({ items, rowRef, outline }) {
  const set = (key) =>
    items.map((t, i) => (
      <span key={`${key}-${i}`} className="km-item">
        <Link
          href="/services"
          className={`km-word${outline ? " km-word--outline" : ""}`}
          tabIndex={key === "b" ? -1 : 0}
          aria-hidden={key === "b" ? true : undefined}
        >
          {t}
        </Link>
        <span className="km-star" aria-hidden>
          ✦
        </span>
      </span>
    ));
  return (
    <div className="km-row">
      <div className="km-track" ref={rowRef}>
        <div className="km-set">{set("a")}</div>
        <div className="km-set" aria-hidden>
          {set("b")}
        </div>
      </div>
    </div>
  );
}

/**
 * Two counter-moving lines of services. Scroll speed pushes them faster
 * and skews the type, so the band reacts to how you move through the page.
 */
export default function KineticMarquee() {
  const aRef = useRef(null);
  const bRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return undefined;

    let raf = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let boost = 0;
    let dir = 1;
    let xA = 0;
    let xB = 0;
    let visible = true;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (rootRef.current) io.observe(rootRef.current);

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += (Math.min(MAX_BOOST, Math.abs(dy) / Math.max(dt, 0.001) / 6) - boost) * 0.12;

      if (visible && aRef.current && bRef.current) {
        const v = (BASE_SPEED + boost) * dt * dir;
        const wA = aRef.current.scrollWidth / 2 || 1;
        const wB = bRef.current.scrollWidth / 2 || 1;
        xA = (((xA - v) % wA) - wA) % wA;
        xB = (((xB + v) % wB) - wB) % wB;
        const skew = Math.max(-8, Math.min(8, (boost / MAX_BOOST) * 8 * dir));
        aRef.current.style.transform = `translate3d(${xA}px,0,0) skewX(${-skew}deg)`;
        bRef.current.style.transform = `translate3d(${xB}px,0,0) skewX(${skew}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={rootRef} className="kinetic-marquee" aria-label="Services">
      <Row items={ROW_A} rowRef={aRef} />
      <Row items={ROW_B} rowRef={bRef} outline />
    </section>
  );
}
