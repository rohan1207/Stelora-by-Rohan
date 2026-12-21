/** Work desk index — composed from the client content pack (projects + work desk map). */
import projects from "./contentPack/projects.json";
import workDesk from "./contentPack/work_desk.json";
import limited from "./contentPack/limited_assignments.json";

const LIMITED_COPY = {
  "house-of-steam": {
    industry: "Logo-only assignment",
    title: "A mark built for recognition",
    summary: "Logo design assignment — a distinct, practical mark for the brand.",
    deliverables: ["Logo design"],
  },
  pawpular: {
    industry: "Logo-only assignment",
    title: "A friendly, memorable mark",
    summary: "Logo design assignment focused on a simple, recognisable identity mark.",
    deliverables: ["Logo design"],
  },
  "cheese-quake-co": {
    industry: "Logo-only assignment",
    title: "Primary mark and wordmark",
    summary: "Logo design assignment with primary mark and wordmark variations.",
    deliverables: ["Primary mark", "Wordmark variations"],
  },
  "akind-beauty": {
    industry: "One-off UGC shoot",
    title: "Creator-led beauty content",
    summary: "A one-off UGC shoot producing creator-style content for the brand.",
    deliverables: ["UGC shoot", "Video stills and short-form edits"],
  },
};

const PRACTICE_META = {
  Social: {
    id: "social",
    blurb: "A recognisable brand voice and a repeatable content system across the platforms that matter.",
  },
  Performance: {
    id: "performance",
    blurb: "Paid-media creative and optimisation connected to meaningful actions across the journey.",
  },
  Web: {
    id: "web",
    blurb: "Digital experiences with clearer navigation, content and conversion intent.",
  },
  Brand: {
    id: "brand",
    blurb: "Identities that are distinct, consistent and practical to use.",
  },
  Production: {
    id: "production",
    blurb: "Strategy turned into visual stories that feel right for the brand and platform.",
  },
  Industries: {
    id: "industries",
    blurb: "Hospitality, automotive, education, finance, jewellery, commerce, wellness and more.",
  },
};

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function capitalise(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const RECORDS = {};

for (const p of projects) {
  RECORDS[p.slug] = {
    slug: p.slug,
    name: p.name,
    industry: p.industry,
    title: p.title,
    summary: p.summary,
    deliverables: (p.deliverables || []).map(capitalise),
    caseStudy: p.caseStudy || null,
    kind: "project",
  };
}

for (const l of limited) {
  const copy = LIMITED_COPY[l.slug];
  if (!copy || RECORDS[l.slug]) continue;
  RECORDS[l.slug] = {
    slug: l.slug,
    name: l.name,
    ...copy,
    caseStudy: null,
    kind: "limited",
  };
}

export const WORK_PRACTICES = Object.entries(workDesk).map(([label, folders], i) => {
  const meta = PRACTICE_META[label] || { id: slugify(label), blurb: "" };
  const folderList = Object.entries(folders)
    .map(([folderLabel, slugs]) => ({
      id: slugify(folderLabel),
      label: folderLabel,
      slugs: slugs.filter((s) => RECORDS[s]),
    }))
    .filter((f) => f.slugs.length);

  const all = [...new Set(folderList.flatMap((f) => f.slugs))];

  return {
    id: meta.id,
    label,
    index: String(i + 1).padStart(2, "0"),
    blurb: meta.blurb,
    folders: folderList,
    slugs: all,
  };
});

export function getWorkRecord(slug) {
  return RECORDS[slug] || null;
}

export const WORK_STATS = [
  { value: projects.length, label: "Projects" },
  { value: projects.filter((p) => p.caseStudy).length, label: "Case studies" },
  { value: new Set(projects.map((p) => p.industry)).size, label: "Industries" },
];

export const WORK_INDEX_COPY = {
  kicker: "Work desk",
  titleBefore: "Explore what",
  titleAccent: "we build.",
  body: "Open a practice to discover the brands, campaigns and digital experiences behind our work.",
};
