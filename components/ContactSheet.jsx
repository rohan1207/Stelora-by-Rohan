import { useState } from "react";
import Link from "next/link";
import SectionSticker from "@/components/SectionSticker";
import { CONTACT_SHEET_COPY, CONTACT_SHEET_FRAMES } from "@/data/contactSheet";

const HOME_SERVICES = CONTACT_SHEET_FRAMES.filter((s) => s.id !== "b2b").slice(0, 7);

/**
 * Homepage services as an expanding gallery. Hover or tap opens a card;
 * the name stays visible on every panel. View all goes to /services.
 */
export default function ContactSheet() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="home-services" aria-labelledby="hs-heading">
      <div className="hs-inner">
        <header className="hs-head">
          <div>
            <SectionSticker>{CONTACT_SHEET_COPY.kicker}</SectionSticker>
            <h2 id="hs-heading" className="stelora-heading stelora-heading--lg">
              {CONTACT_SHEET_COPY.title}
            </h2>
            <p className="stelora-lede hs-head__lede">{CONTACT_SHEET_COPY.body}</p>
          </div>
          <Link href="/services" className="btn-pill btn-pill-outline hs-head__cta px-7 py-3.5 text-[0.7rem]">
            View all services
          </Link>
        </header>

        <div className="hs-gallery" role="list">
          {HOME_SERVICES.map((service, i) => {
            const open = i === active;
            return (
              <article
                key={service.id}
                role="listitem"
                className={`hs-panel${open ? " is-open" : ""}`}
                onMouseEnter={() => setActive(i)}
              >
                <button
                  type="button"
                  className="hs-panel__hit"
                  aria-expanded={open}
                  aria-controls={`hs-panel-${service.id}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="hs-panel__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={service.image} alt="" draggable={false} />
                  </span>
                  <span className="hs-panel__shade" aria-hidden />
                  <span className="hs-panel__spine">
                    <span>{service.frame}</span>
                    <span>{service.short}</span>
                  </span>
                </button>

                <div id={`hs-panel-${service.id}`} className="hs-panel__detail" hidden={!open}>
                  <p className="hs-panel__kicker">{service.frame}</p>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link href={`/services#${service.anchor || service.id}`} className="hs-panel__link">
                    See this service
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
