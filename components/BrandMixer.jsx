import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import SectionSticker from "@/components/SectionSticker";
import { PACKAGES } from "@/data/siteContent";

const CHANNELS = [
  { id: "content", label: "Content", hint: "Social, editorial, production" },
  { id: "performance", label: "Performance", hint: "Paid media, conversion" },
  { id: "brand", label: "Brand", hint: "Identity, packaging" },
  { id: "web", label: "Web & SEO", hint: "Site, search, journey" },
  { id: "launch", label: "Launch", hint: "Campaigns, offline" },
];

const PRESETS = [
  { id: "presence", label: "Build presence", mix: { content: 8, performance: 2, brand: 5, web: 3, launch: 1 } },
  { id: "enquiries", label: "Grow enquiries", mix: { content: 5, performance: 9, brand: 2, web: 5, launch: 1 } },
  { id: "launch", label: "Launch something new", mix: { content: 4, performance: 3, brand: 8, web: 5, launch: 9 } },
  { id: "all", label: "Do it together", mix: { content: 8, performance: 8, brand: 6, web: 7, launch: 5 } },
];

const START = { content: 6, performance: 3, brand: 4, web: 3, launch: 2 };
const SEGMENTS = 10;
const pkg = (name) => PACKAGES.find((p) => p.name === name);

function recommend(mix) {
  const v = CHANNELS.map((c) => mix[c.id]);
  const total = v.reduce((a, b) => a + b, 0);
  const strong = v.filter((x) => x >= 6).length;
  if (total < 8) {
    return {
      name: "Start with a conversation",
      blurb:
        "Not sure where to begin? Tell us about your brand and current challenge — we will use the brief to understand which disciplines are relevant.",
      interest: "",
    };
  }
  if (strong >= 3) return { ...pkg("Integrated growth partnership"), interest: "Integrated growth partnership" };
  if (Math.max(mix.brand, mix.launch) > Math.max(mix.content, mix.performance)) {
    return {
      name: "Brand and launch projects",
      blurb: "For new identities, websites, campaigns, packaging or launch requirements with a defined scope.",
      interest: "Brand and launch project",
    };
  }
  if (mix.performance >= mix.content) {
    return { ...pkg("Performance & conversion"), interest: "Performance & conversion package" };
  }
  return { ...pkg("Content & creative"), interest: "Content & creative package" };
}

function Meter({ value }) {
  return (
    <span className="bm-meter" aria-hidden>
      {Array.from({ length: SEGMENTS }, (_, i) => {
        const n = SEGMENTS - i;
        const on = n <= value;
        const tone = n > 8 ? "hot" : n > 5 ? "warm" : "cool";
        return <span key={n} className={`bm-meter__seg bm-meter__seg--${tone}${on ? " is-on" : ""}`} />;
      })}
    </span>
  );
}

/**
 * "No two brands need exactly the same mix" — as a studio mixing desk.
 * Ride the faders; the output screen suggests a starting point.
 */
export default function BrandMixer() {
  const [mix, setMix] = useState(START);
  const [preset, setPreset] = useState(null);
  const out = useMemo(() => recommend(mix), [mix]);
  const live = CHANNELS.filter((c) => mix[c.id] >= 4);

  const set = (id, value) => {
    setPreset(null);
    setMix((m) => ({ ...m, [id]: value }));
  };

  const href = out.interest ? { pathname: "/contact", query: { interest: out.interest } } : "/contact";

  return (
    <section id="mix" className="brand-mixer" aria-labelledby="bm-heading">
      <div className="bm-inner">
        <header className="bm-head">
          <SectionSticker>Build your mix</SectionSticker>
          <h2 id="bm-heading" className="stelora-heading stelora-heading--lg">
            No two brands need <em className="bm-head__accent">the same mix.</em>
          </h2>
          <p className="stelora-lede bm-head__lede">
            We offer focused projects and integrated growth partnerships, with deliverables, production
            needs, media budgets and reporting agreed in advance. Ride the faders to find your starting point.
          </p>
        </header>

        <div className="bm-desk">
          <div className="bm-desk__top" aria-hidden>
            <span className="bm-desk__brand">STELORA · SM-05</span>
            <span className="bm-desk__leds">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="bm-desk__grid">
            <div className="bm-channels" role="group" aria-label="Service mix">
              {CHANNELS.map((c, idx) => (
                <div key={c.id} className="bm-strip">
                  <span className="bm-strip__no" aria-hidden>
                    CH {idx + 1}
                  </span>
                  <span className={`bm-knob${mix[c.id] >= 4 ? " is-live" : ""}`} aria-hidden>
                    <span style={{ transform: `rotate(${-135 + mix[c.id] * 27}deg)` }} />
                  </span>
                  <div className="bm-strip__body">
                    <Meter value={mix[c.id]} />
                    <span className="bm-fader">
                      <span className="bm-fader__scale" aria-hidden>
                        <i>10</i>
                        <i>5</i>
                        <i>0</i>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={10}
                        step={1}
                        value={mix[c.id]}
                        onChange={(e) => set(c.id, Number(e.target.value))}
                        aria-label={`${c.label} — ${c.hint}`}
                        aria-valuetext={`${mix[c.id]} of 10`}
                      />
                    </span>
                  </div>
                  <span className="bm-strip__value">{String(mix[c.id]).padStart(2, "0")}</span>
                  <span className="bm-strip__label">{c.label}</span>
                  <span className="bm-strip__hint">{c.hint}</span>
                </div>
              ))}
            </div>

            <div className="bm-output">
              <div className="bm-screen" aria-live="polite">
                <span className="bm-screen__tag">Suggested starting point</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={out.name}
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <p className="bm-screen__name">{out.name}</p>
                    <p className="bm-screen__blurb">{out.blurb}</p>
                  </motion.div>
                </AnimatePresence>
                <ul className="bm-screen__live" aria-label="Channels in your mix">
                  {live.length ? (
                    live.map((c) => <li key={c.id}>{c.label}</li>)
                  ) : (
                    <li className="is-empty">Bring a fader up</li>
                  )}
                </ul>
              </div>

              <div className="bm-presets" role="group" aria-label="Quick mixes">
                <span className="bm-presets__label">Quick mixes</span>
                <div className="bm-presets__row">
                  {PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`bm-preset${preset === p.id ? " is-on" : ""}`}
                      aria-pressed={preset === p.id}
                      onClick={() => {
                        setPreset(p.id);
                        setMix(p.mix);
                      }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <Link href={href} className="btn-pill btn-pill-gold bm-cta px-7 py-3.5 text-[0.7rem]">
                Request a tailored proposal
              </Link>
              <p className="bm-note">A starting point, not a quote — every proposal is scoped to your brief.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
