import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SectionSticker from "@/components/SectionSticker";
import { FAQ, TESTIMONIALS } from "@/data/siteContent";

/**
 * FAQ accordion with a cursor-tracked badge, beside a pinned client note.
 */
export default function FaqDesk() {
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState(-1);
  const listRef = useRef(null);
  const badgeRef = useRef(null);
  const quote = TESTIMONIALS[0];

  useEffect(() => {
    const list = listRef.current;
    const badge = badgeRef.current;
    if (!list || !badge || !window.matchMedia("(pointer: fine)").matches) return undefined;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      badge.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      const r = list.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    list.addEventListener("pointermove", move);
    return () => {
      list.removeEventListener("pointermove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="faq" className="faq-desk" aria-labelledby="faq-heading">
      <div className="fq-inner">
        <div className="fq-side">
          <SectionSticker>Questions, answered</SectionSticker>
          <h2 id="faq-heading" className="stelora-heading stelora-heading--lg">
            Good questions <em className="fq-accent">before a good brief.</em>
          </h2>
          <p className="stelora-lede fq-lede">
            The things brands usually ask us first. Anything else —{" "}
            <Link href="/contact" className="fq-link">
              just ask
            </Link>
            .
          </p>

          {quote ? (
            <figure className="fq-note">
              <span className="fq-note__tape" aria-hidden />
              <span className="fq-note__mark" aria-hidden>
                “
              </span>
              <blockquote>{quote.quote}</blockquote>
              <figcaption>
                <span className="fq-note__author">{quote.author}</span>
                <span className="fq-note__role">{quote.role}</span>
              </figcaption>
            </figure>
          ) : null}
        </div>

        <div
          ref={listRef}
          className={`fq-list${hover >= 0 ? " is-hovering" : ""}`}
          onPointerLeave={() => setHover(-1)}
        >
          <span ref={badgeRef} className="fq-badge" aria-hidden>
            <span>{hover === open ? "Close" : "Open"}</span>
          </span>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`fq-item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`fq-q-${i}`}
                    className="fq-q"
                    aria-expanded={isOpen}
                    aria-controls={`fq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    onPointerEnter={() => setHover(i)}
                  >
                    <span className="fq-q__no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="fq-q__text">{item.q}</span>
                    <span className="fq-q__icon" aria-hidden />
                  </button>
                </h3>
                <div id={`fq-a-${i}`} role="region" aria-labelledby={`fq-q-${i}`} className="fq-a">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
