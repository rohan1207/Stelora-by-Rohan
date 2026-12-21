import { useCallback, useEffect, useRef, useState } from "react";
import SectionSticker from "@/components/SectionSticker";
import { INSTRUMENT_DIAL_SECTION, INSTRUMENT_DIALS } from "@/data/instrumentDials";

const START_DEG = 135; // bottom-left (SVG y-down)
const SWEEP_DEG = 270;
const TICKS = 101;
const MAJOR_EVERY = 10;

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function easeOutBack(t, bounce = 0.3) {
  const c1 = 1.2 + bounce * 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
}

function formatValue(value, decimals, pad = 0) {
  if (decimals <= 0) return String(Math.round(value)).padStart(pad, "0");
  return value.toFixed(decimals);
}

/** SVG y-down: 0° = right, 90° = down, 180° = left, 270° = up. */
function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  // Rounded so server and client render identical SVG attributes (no hydration mismatch)
  return {
    x: Math.round((cx + r * Math.cos(rad)) * 1000) / 1000,
    y: Math.round((cy + r * Math.sin(rad)) * 1000) / 1000,
  };
}

/**
 * Single hairline gauge — sweep + optional live drift.
 */
function Dial({
  stat,
  size = 200,
  accent = "#1A307B",
  track = "rgba(26, 48, 123, 0.16)",
  text = "#0C1638",
  duration = 1600,
  bounce = 0.32,
  trail = 0.55,
  liveAmount = 0.028,
  delay = 0,
  active,
  live,
  replayKey,
  onHoverStart,
  onHoverEnd,
}) {
  const [display, setDisplay] = useState(stat.min ?? 0);
  const [needleT, setNeedleT] = useState(0);
  const rafRef = useRef(0);
  const liveRafRef = useRef(0);
  const baseTRef = useRef(0);
  const sweepingRef = useRef(false);

  const min = stat.min ?? 0;
  const max = stat.max ?? 100;
  const range = max - min || 1;
  const targetT = clamp((stat.value - min) / range, 0, 1);

  const stopAll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (liveRafRef.current) cancelAnimationFrame(liveRafRef.current);
    rafRef.current = 0;
    liveRafRef.current = 0;
    sweepingRef.current = false;
  }, []);

  const runLive = useCallback(() => {
    if (liveRafRef.current) cancelAnimationFrame(liveRafRef.current);
    // Hand can drift; the readout stays locked on the final target value.
    setDisplay(stat.value);
    const tick = (now) => {
      if (sweepingRef.current) {
        liveRafRef.current = requestAnimationFrame(tick);
        return;
      }
      const drift =
        Math.sin(now / 420) * liveAmount + Math.sin(now / 910) * liveAmount * 0.45;
      const t = clamp(baseTRef.current + drift, 0, 1);
      setNeedleT(t);
      liveRafRef.current = requestAnimationFrame(tick);
    };
    liveRafRef.current = requestAnimationFrame(tick);
  }, [liveAmount, stat.value]);

  const sweepTo = useCallback(
    (toT, { thenLive = false } = {}) => {
      stopAll();
      sweepingRef.current = true;
      setNeedleT(0);
      setDisplay(min);
      const startAt = performance.now() + delay;

      const frame = (now) => {
        if (now < startAt) {
          rafRef.current = requestAnimationFrame(frame);
          return;
        }
        const raw = clamp((now - startAt) / duration, 0, 1);
        const eased = easeOutBack(raw, bounce);
        const t = toT * clamp(eased, 0, 1.12);
        setNeedleT(clamp(t, 0, 1.08));
        setDisplay(min + clamp(t, 0, 1) * range);
        if (raw < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          sweepingRef.current = false;
          baseTRef.current = toT;
          setNeedleT(toT);
          setDisplay(stat.value);
          if (thenLive) runLive();
        }
      };
      rafRef.current = requestAnimationFrame(frame);
    },
    [bounce, delay, duration, min, range, runLive, stat.value, stopAll],
  );

  useEffect(() => {
    if (!active) {
      stopAll();
      setNeedleT(0);
      setDisplay(min);
      return undefined;
    }
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) {
      baseTRef.current = targetT;
      setNeedleT(targetT);
      setDisplay(stat.value);
      return undefined;
    }
    sweepTo(targetT, { thenLive: true });
    return stopAll;
  }, [active, replayKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!active || sweepingRef.current) return undefined;
    if (live) {
      baseTRef.current = targetT;
      runLive();
      return () => {
        if (liveRafRef.current) cancelAnimationFrame(liveRafRef.current);
      };
    }
    if (liveRafRef.current) cancelAnimationFrame(liveRafRef.current);
    setNeedleT(targetT);
    setDisplay(stat.value);
    return undefined;
  }, [live, active]); // eslint-disable-line react-hooks/exhaustive-deps

  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.42;
  const needleLen = outerR * 0.92;
  const needleAngle = START_DEG + needleT * SWEEP_DEG;
  const tip = polar(cx, cy, needleLen, needleAngle);
  const hub = polar(cx, cy, size * 0.04, needleAngle);

  const ticks = [];
  for (let i = 0; i < TICKS; i += 1) {
    const t = i / (TICKS - 1);
    const deg = START_DEG + t * SWEEP_DEG;
    const major = i % MAJOR_EVERY === 0;
    const lit = t <= needleT + 0.002;
    const fade = lit ? 1 - (1 - t / Math.max(needleT, 0.001)) * trail : 0;
    const innerR = outerR - (major ? size * 0.07 : size * 0.045);
    const a = polar(cx, cy, innerR, deg);
    const b = polar(cx, cy, outerR, deg);
    ticks.push(
      <line
        key={i}
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke={lit ? accent : track}
        strokeOpacity={lit ? 0.35 + fade * 0.65 : 1}
        strokeWidth={major ? size * 0.009 : size * 0.0055}
        strokeLinecap="round"
      />,
    );
  }

  const valueText = formatValue(display, stat.decimals ?? 0, stat.pad);

  return (
    <button
      type="button"
      className={`instr-dial${live ? " is-live" : ""}`}
      style={{ width: size, maxWidth: "100%" }}
      aria-label={
        stat.note
          ? `Step ${formatValue(stat.value, stat.decimals ?? 0, stat.pad)}: ${stat.label}. ${stat.note}`
          : `${stat.label}: ${formatValue(stat.value, stat.decimals ?? 0)}${stat.unit || ""}`
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
    >
      <span className="instr-dial__face">
        <svg
          className="instr-dial__svg"
          viewBox={`0 0 ${size} ${size}`}
          width={size}
          height={size}
          aria-hidden
        >
          {ticks}
          <line
            x1={hub.x}
            y1={hub.y}
            x2={tip.x}
            y2={tip.y}
            stroke={text}
            strokeWidth={size * 0.008}
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r={size * 0.018} fill={text} />
        </svg>

        <span className="instr-dial__readout" style={{ color: text }}>
          <span className="instr-dial__value">
            {valueText}
            {stat.unit ? <span className="instr-dial__unit">{stat.unit}</span> : null}
          </span>
        </span>
      </span>
      <span className="instr-dial__label">{stat.label}</span>
      {stat.note ? <span className="instr-dial__note">{stat.note}</span> : null}
    </button>
  );
}

/**
 * Homepage instrument dials — custom Stelora build (not React Bits).
 * Sweeps in on view, stays live, replays on hover.
 */
export default function InstrumentDialSection() {
  const rootRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [replayKeys, setReplayKeys] = useState(() =>
    Object.fromEntries(INSTRUMENT_DIALS.map((d) => [d.id, 0])),
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const bumpReplay = (id) => {
    setReplayKeys((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <section
      ref={rootRef}
      id="signals"
      className="instr-dials"
      aria-labelledby="instr-dials-heading"
    >
      <div className="instr-dials__glow" aria-hidden />
      <div className="instr-dials__inner">
        <div className="instr-dials__head">
          <SectionSticker center>{INSTRUMENT_DIAL_SECTION.kicker}</SectionSticker>
          <h2 id="instr-dials-heading" className="stelora-heading stelora-heading--lg">
            {INSTRUMENT_DIAL_SECTION.titleBefore}{" "}
            <em className="instr-dials__accent">{INSTRUMENT_DIAL_SECTION.titleAccent}</em>
          </h2>
          <p className="stelora-lede stelora-lede--center mx-auto max-w-xl">
            {INSTRUMENT_DIAL_SECTION.body}
          </p>
        </div>

        <div className="instr-dials__row" role="group" aria-label="Stelora instrument dials">
          {INSTRUMENT_DIALS.map((stat, i) => (
            <Dial
              key={stat.id}
              stat={stat}
              delay={i * 140}
              active={inView}
              live={inView || hoverId === stat.id}
              replayKey={`${stat.id}-${replayKeys[stat.id]}`}
              onHoverStart={() => {
                setHoverId(stat.id);
                bumpReplay(stat.id);
              }}
              onHoverEnd={() => setHoverId(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
