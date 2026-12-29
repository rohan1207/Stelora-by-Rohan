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

/** Verified project visuals only: client creatives, official brand photos, or real logos. */
const WORK_IMAGES = {
  "catch-a-trip": {
    image: "/content/projects/catch-a-trip-dubai.webp",
    imageMode: "cover",
    imageAlt: "Dubai destination photograph published by Catch A Trip",
  },
  "the-arboreal-resort": {
    image: "/content/projects/arboreal-hero.jpg",
    imageMode: "cover",
    imageAlt: "Forest waterfall at The Arboreal Resort",
  },
  "deham-naturecure": {
    image: "/content/projects/deham-photo.webp",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Yoga practice at Deham Naturecure",
  },
  "taurus-group": {
    image: "/content/projects/taurus-logo.png",
    imageMode: "logo",
    imageTone: "dark",
    imageAlt: "Taurus Group logo",
  },
  exaltride: {
    image: "/content/brands/clear/exaltride.png",
    imageMode: "logo",
    imageAlt: "ExaltRide logo",
  },
  bodyguard: {
    image: "/content/projects/exaltride-banner.png",
    imageMode: "cover",
    imageAlt: "BODYGUARD dashcam campaign by ExaltRide",
  },
  "house-of-seya": {
    image: "/content/projects/seya-necklace.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "House of Seya diamond necklace",
  },
  codingzen: {
    image: "/content/creatives/codingzen.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "CodingZen social creative",
  },
  "my-notice-track": {
    image: "/content/brands/my-notice-track-stacked.png",
    imageMode: "logo",
    imageAlt: "My Notice Track logo",
  },
  "azzir-events-azee": {
    image: "/content/projects/azzir-nye.webp",
    imageMode: "cover",
    imageAlt: "Azzir New Year's Eve party banner",
  },
  goosefits: {
    image: "/content/projects/goosefits-g1.webp",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Goosefits motorcycle handlebar risers",
  },
  "carnation-interio": {
    image: "/content/projects/carnation-interior.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Interior designed by Carnation Interio",
  },
  "deepcrafts-studio": {
    image: "/content/projects/deepcraft-work.png",
    imageMode: "cover",
    imageAlt: "Tattoo work by Deep Crafts Studio",
  },
  "amaraa-journeyys": {
    image: "/content/projects/amaraa-hero.webp",
    imageMode: "cover",
    imageAlt: "Mountain landscape from the Amaraa Journeyys site",
  },
  "label-pearl-lotus": {
    image: "/content/globe/frame-042.png",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Heritage shirts collection by Label Pearl and Lotus",
  },
  "pride-world-city-marathon": {
    image: "/content/projects/pride-logo.jpg",
    imageMode: "logo",
    imageAlt: "Pride World City logo",
  },
  "dp-white-banddhan": {
    image: "/content/projects/dp-white-creative.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "DP White Banddhan paint creative",
  },
  proprise: {
    image: "/content/projects/proprise-property.jpg",
    imageMode: "cover",
    imageAlt: "Residential property listed by Proprise",
  },
  "moto-fusion": {
    image: "/content/projects/moto-logo.png",
    imageMode: "logo",
    imageAlt: "Moto Fusion logo",
  },
  pearlica: {
    image: "/content/projects/pearlica-banner.png",
    imageMode: "cover",
    imageAlt: "Pearlica sterling silver earrings",
  },
  revono: {
    image: "/content/projects/revono-identity.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Revono identity campaign still",
  },
  digestaveda: {
    image: "/content/projects/digestaveda-product.png",
    imageMode: "logo",
    imageAlt: "Digestaveda natural digestive powder pack",
  },
  "brownie-cottage": {
    image: "/content/globe/extra-brownie-caught.jpg",
    imageMode: "cover",
    imageFit: "contain",
    imageAlt: "Brownie Cottage social creative",
  },
  "cheese-quake-co": {
    image: "/content/brands/cheese-quake-mark.png",
    imageMode: "logo",
    imageAlt: "Cheese Quakes and Co. mark",
  },
  "between-the-walls": {
    image: "/content/projects/btw-meeting.avif",
    imageMode: "cover",
    imageAlt: "Meeting room interior by Between The Walls",
  },
  "akind-beauty": {
    image: "/content/projects/akind-product.jpg",
    imageMode: "logo",
    imageAlt: "Akind On Cloud Nine moisturiser",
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
    ...(WORK_IMAGES[p.slug] || {}),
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
    ...(WORK_IMAGES[l.slug] || {}),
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
