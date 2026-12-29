import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import SectionSticker from "@/components/SectionSticker";
import {
  WORK_INDEX_COPY,
  WORK_PRACTICES,
  WORK_STATS,
  getWorkRecord,
} from "@/data/workIndex";

const PHONE_CAP = 6;

const COVER_TONES = [
  { bg: "#1A307B", ink: "#FFF4E0", line: "rgba(255, 244, 224, 0.12)" },
  { bg: "#0C1638", ink: "#F2E6D0", line: "rgba(242, 230, 208, 0.1)" },
  { bg: "#F2E6D0", ink: "#1A307B", line: "rgba(26, 48, 123, 0.1)" },
  { bg: "#DCE6FA", ink: "#0C1638", line: "rgba(12, 22, 56, 0.08)" },
  { bg: "#243A8C", ink: "#FFF8EF", line: "rgba(255, 248, 239, 0.12)" },
  { bg: "#F6E2D3", ink: "#1A307B", line: "rgba(26, 48, 123, 0.1)" },
];

function toneFor(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return COVER_TONES[h % COVER_TONES.length];
}

function initials(name) {
  const words = name
    .replace(/[^\p{L}\p{N}\s&]/gu, " ")
    .split(/\s+/)
    .filter((w) => w && !/^(the|by|and|of|&)$/i.test(w));
  return (words[0]?.[0] || "") + (words[1]?.[0] || "");
}

function recordHref(record) {
  return record.caseStudy ? `/case-studies/${record.caseStudy}` : "/contact";
}

function recordCta(record) {
  return record.caseStudy ? "Read the case study" : "Discuss a similar project";
}

function FileCover({ record, fileNo, practiceLabel }) {
  const tone = toneFor(record.slug);
  const hasImage = Boolean(record.image);
  const mode = record.imageMode === "logo" ? "logo" : "cover";
  const toneName = record.imageTone === "dark" ? "dark" : "light";
  return (
    <div
      className={`wi-cover${hasImage ? " wi-cover--media" : ""}${hasImage ? ` wi-cover--${mode}` : ""}${
        hasImage && mode === "logo" ? ` wi-cover--${toneName}` : ""
      }${hasImage && record.imageFit === "contain" ? " wi-cover--contain" : ""}`}
      style={
        hasImage
          ? undefined
          : { "--wi-cover-bg": tone.bg, "--wi-cover-ink": tone.ink, "--wi-cover-line": tone.line }
      }
    >
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="wi-cover__img" src={record.image} alt={record.imageAlt || record.name} />
      ) : (
        <span className="wi-cover__mono" aria-hidden>
          {initials(record.name)}
        </span>
      )}
      <span className="wi-cover__tab">
        File {fileNo} · {practiceLabel}
      </span>
      <span className="wi-cover__industry">{record.industry}</span>
      {record.caseStudy ? <span className="wi-cover__stamp">Case study</span> : null}
    </div>
  );
}

function Deliverables({ items, max }) {
  const list = max ? items.slice(0, max) : items;
  if (!list.length) return null;
  return (
    <ul className="wi-deliverables">
      {list.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  );
}

/**
 * Homepage work desk — an editorial index of Stelora projects by practice.
 */
export default function WorkIndex() {
  const [practiceId, setPracticeId] = useState(WORK_PRACTICES[0].id);
  const [folderId, setFolderId] = useState("all");
  const practice = useMemo(
    () => WORK_PRACTICES.find((p) => p.id === practiceId) || WORK_PRACTICES[0],
    [practiceId],
  );
  const folder = folderId === "all" ? null : practice.folders.find((f) => f.id === folderId);
  const records = useMemo(
    () => (folder ? folder.slugs : practice.slugs).map(getWorkRecord).filter(Boolean),
    [folder, practice],
  );
  const [selectedSlug, setSelectedSlug] = useState(records[0]?.slug ?? null);
  const [showAll, setShowAll] = useState(false);
  const rowRefs = useRef([]);
  const listRef = useRef(null);

  useEffect(() => {
    setSelectedSlug(records[0]?.slug ?? null);
    setShowAll(false);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [records]);

  const hiddenOnPhone = Math.max(0, records.length - PHONE_CAP);

  const selectedIndex = Math.max(
    0,
    records.findIndex((r) => r.slug === selectedSlug),
  );
  const selected = records[selectedIndex] || null;

  const selectPractice = (id) => {
    setPracticeId(id);
    setFolderId("all");
  };

  const onListKeyDown = useCallback(
    (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const next = clampIndex(selectedIndex + (e.key === "ArrowDown" ? 1 : -1), records.length);
      setSelectedSlug(records[next].slug);
      rowRefs.current[next]?.focus();
    },
    [records, selectedIndex],
  );

  const pathLabel = folder ? folder.label : `All ${practice.label.toLowerCase()} work`;
  const listKey = `${practice.id}-${folderId}`;

  return (
    <section id="work" className="work-index" aria-labelledby="work-index-heading">
      <div className="work-index__glow" aria-hidden />
      <div className="wi-inner">
        <header className="wi-head">
          <div className="wi-head__copy">
            <SectionSticker>{WORK_INDEX_COPY.kicker}</SectionSticker>
            <h2 id="work-index-heading" className="wi-head__title stelora-heading stelora-heading--lg">
              {WORK_INDEX_COPY.titleBefore} <em>{WORK_INDEX_COPY.titleAccent}</em>
            </h2>
            <p className="wi-head__lede stelora-lede">{WORK_INDEX_COPY.body}</p>
          </div>
          <dl className="wi-stats">
            {WORK_STATS.map((s) => (
              <div key={s.label} className="wi-stat">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="wi-board">
          {/* Practices + folders */}
          <nav className="wi-rail" aria-label="Practices">
            <p className="wi-rail__label">Practices</p>
            <ul className="wi-practices">
              {WORK_PRACTICES.map((p) => {
                const active = p.id === practice.id;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`wi-practice${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => selectPractice(p.id)}
                    >
                      <span className="wi-practice__n">{p.index}</span>
                      <span className="wi-practice__label">{p.label}</span>
                      <span className="wi-practice__count">{p.slugs.length}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="wi-rail__label wi-rail__label--folders">Folders</p>
            <ul className="wi-folders">
              <li>
                <button
                  type="button"
                  className={`wi-folder${folderId === "all" ? " is-active" : ""}`}
                  aria-pressed={folderId === "all"}
                  onClick={() => setFolderId("all")}
                >
                  <span className="wi-folder__glyph" aria-hidden />
                  <span className="wi-folder__label">All</span>
                  <span className="wi-folder__count">{practice.slugs.length}</span>
                </button>
              </li>
              {practice.folders.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    className={`wi-folder${folderId === f.id ? " is-active" : ""}`}
                    aria-pressed={folderId === f.id}
                    onClick={() => setFolderId(f.id)}
                  >
                    <span className="wi-folder__glyph" aria-hidden />
                    <span className="wi-folder__label">{f.label}</span>
                    <span className="wi-folder__count">{f.slugs.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Project index */}
          <div className="wi-index">
            <div className="wi-index__bar">
              <p className="wi-index__path">
                <span>{practice.label}</span>
                <span aria-hidden>/</span>
                <strong>{pathLabel}</strong>
              </p>
              <p className="wi-index__count">
                {records.length} {records.length === 1 ? "project" : "projects"}
              </p>
            </div>
            <p className="wi-index__blurb">{practice.blurb}</p>

            <div
              ref={listRef}
              className="wi-list"
              role="list"
              onKeyDown={onListKeyDown}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={listKey}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {records.map((r, i) => {
                    const active = r.slug === selected?.slug;
                    const extra = !showAll && i >= PHONE_CAP;
                    return (
                      <div
                        key={r.slug}
                        role="listitem"
                        className={`wi-item${active ? " is-active" : ""}${extra ? " is-extra" : ""}`}
                      >
                        <button
                          ref={(el) => {
                            rowRefs.current[i] = el;
                          }}
                          type="button"
                          className="wi-row"
                          aria-expanded={active}
                          onClick={() => setSelectedSlug(r.slug)}
                          onMouseEnter={() => setSelectedSlug(r.slug)}
                        >
                          <span className="wi-row__n">{String(i + 1).padStart(2, "0")}</span>
                          <span className="wi-row__main">
                            <span className="wi-row__name">{r.name}</span>
                            <span className="wi-row__industry">{r.industry}</span>
                          </span>
                          {r.caseStudy ? <span className="wi-row__badge">Case study</span> : null}
                          <span className="wi-row__arrow" aria-hidden>
                            →
                          </span>
                        </button>

                        {/* Inline details — phones / tablets only */}
                        {active ? (
                          <div className="wi-row__details">
                            <FileCover
                              record={r}
                              fileNo={String(i + 1).padStart(2, "0")}
                              practiceLabel={practice.label}
                            />
                            <p className="wi-row__title">{r.title}</p>
                            <p className="wi-row__summary">{r.summary}</p>
                            <Deliverables items={r.deliverables} max={3} />
                            <Link href={recordHref(r)} className="wi-link">
                              {recordCta(r)} <span aria-hidden>↗</span>
                            </Link>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}

                  {hiddenOnPhone > 0 && !showAll ? (
                    <button type="button" className="wi-more" onClick={() => setShowAll(true)}>
                      Show all {records.length} projects <span aria-hidden>↓</span>
                    </button>
                  ) : null}

                  <p className="wi-end">
                    <span aria-hidden />
                    End of folder · {records.length} {records.length === 1 ? "project" : "projects"}
                    <span aria-hidden />
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Spotlight file — desktop */}
          <aside className="wi-spot" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.article
                  key={selected.slug}
                  className="wi-file"
                  initial={{ opacity: 0, y: 10, rotate: -0.6 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FileCover
                    record={selected}
                    fileNo={String(selectedIndex + 1).padStart(2, "0")}
                    practiceLabel={practice.label}
                  />
                  <div className="wi-file__body">
                    <h3 className="wi-file__name">{selected.name}</h3>
                    <p className="wi-file__title">{selected.title}</p>
                    <p className="wi-file__summary">{selected.summary}</p>
                    {selected.deliverables.length ? (
                      <>
                        <p className="wi-file__label">What we delivered</p>
                        <Deliverables items={selected.deliverables} max={5} />
                      </>
                    ) : null}
                    <Link href={recordHref(selected)} className="btn-pill btn-pill-primary wi-file__cta">
                      <span>{recordCta(selected)}</span>
                      <span aria-hidden>↗</span>
                    </Link>
                  </div>
                </motion.article>
              ) : null}
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}

function clampIndex(i, len) {
  if (len <= 0) return 0;
  return Math.max(0, Math.min(len - 1, i));
}
