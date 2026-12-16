/**
 * Syncs Stelora_Website_Content_Pack → data modules + public brand logos.
 * Content only — does not alter UI components.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PACK = path.join(ROOT, "Stelora_Website_Content_Pack");

const COVER_POOL = [
  "/content/creatives/kenya-unexpected.jpg",
  "/content/creatives/vietnam-movement.jpg",
  "/content/creatives/purple-elegance.jpg",
  "/content/creatives/codingzen.jpg",
  "/content/creatives/honest-conversations.png",
  "/content/creatives/art-design.jpg",
  "/content/ads/automobile.png",
  "/content/ads/pune-real-estate.png",
  "/content/ads/ad-shot-1.png",
  "/content/ads/ad-shot-2.png",
  "/content/ads/ad-shot-3.png",
  "/content/posts/carousel-1.png",
  "/content/posts/carousel-2.png",
  "/content/posts/carousel-3.png",
  "/content/posts/carousel-4.png",
  "/content/posts/post-2.png",
  "/content/reels/1.png",
  "/content/reels/2.png",
  "/content/reels/3.png",
];

const COVER_BY_SLUG = {
  "catch-a-trip": "/content/creatives/kenya-unexpected.jpg",
  fimitee: "/content/creatives/vietnam-movement.jpg",
  "the-arboreal-resort": "/content/creatives/kenya-unexpected.jpg",
  "deham-naturecure": "/content/creatives/purple-elegance.jpg",
  shopglobal: "/content/creatives/codingzen.jpg",
  "taurus-group": "/content/ads/ad-shot-1.png",
  exaltride: "/content/ads/automobile.png",
  lumtor: "/content/ads/automobile.png",
  bodyguard: "/content/ads/automobile.png",
  "house-of-seya": "/content/creatives/purple-elegance.jpg",
  codingzen: "/content/creatives/codingzen.jpg",
  "my-notice-track": "/content/posts/carousel-2.png",
  "azzir-events-azee": "/content/creatives/art-design.jpg",
  "pal-love-yoga": "/content/creatives/honest-conversations.png",
  "savory-delights": "/content/posts/carousel-3.png",
  goosefits: "/content/ads/automobile.png",
  "carnation-interio": "/content/ads/pune-real-estate.png",
  "deepcrafts-studio": "/content/creatives/art-design.jpg",
  "amaraa-journeyys": "/content/creatives/kenya-unexpected.jpg",
  "label-pearl-lotus": "/content/creatives/purple-elegance.jpg",
  nami: "/content/creatives/vietnam-movement.jpg",
  "pride-world-city-marathon": "/content/reels/1.png",
  "dp-white-banddhan": "/content/posts/carousel-1.png",
  proprise: "/content/ads/pune-real-estate.png",
  "between-the-walls": "/content/ads/pune-real-estate.png",
  "moto-fusion": "/content/ads/automobile.png",
  pearlica: "/content/creatives/purple-elegance.jpg",
  revono: "/content/ads/automobile.png",
  "royal-crown-dubai": "/content/creatives/purple-elegance.jpg",
  "bedazzled-by-sana-pathan": "/content/reels/2.png",
  "akshhayy-kumar-real-estate": "/content/ads/pune-real-estate.png",
  digestaveda: "/content/creatives/honest-conversations.png",
  "puneri-pratik": "/content/reels/3.png",
  "brownie-cottage": "/content/posts/carousel-4.png",
  "house-of-steam": "/content/posts/carousel-1.png",
  pawpular: "/content/posts/carousel-2.png",
  "cheese-quake-co": "/content/posts/carousel-3.png",
  "akind-beauty": "/content/reels/1.png",
};

const DOMAIN_META = {
  Social: {
    id: "social",
    label: "Social",
    path: "Social",
    icon: "social",
    blurb: "Build a recognisable brand voice and a repeatable content system across the platforms that matter.",
  },
  Performance: {
    id: "performance",
    label: "Performance",
    path: "Performance",
    icon: "ads",
    blurb: "Connect paid-media creative and optimisation to meaningful actions across the customer journey.",
  },
  Web: {
    id: "web",
    label: "Web",
    path: "Web",
    icon: "web",
    blurb: "Create digital experiences with clearer navigation, content and conversion intent.",
  },
  Brand: {
    id: "brand",
    label: "Brand",
    path: "Brand",
    icon: "brand",
    blurb: "Create identities that are distinct, consistent and practical to use.",
  },
  Production: {
    id: "production",
    label: "Production",
    path: "Production",
    icon: "camera",
    blurb: "Turn strategy into visual stories that feel right for the brand and platform.",
  },
  Industries: {
    id: "industries",
    label: "Industries",
    path: "Industries",
    icon: "grid",
    blurb: "Work across hospitality, automotive, education, financial services, jewellery, commerce, wellness and more.",
  },
};

const FOLDER_COLORS = ["#1A307B", "#0C1638", "#243A8C", "#1E3A6E", "#2A458F", "#15285F"];
const FOLDER_ICONS = ["grid", "users", "spark", "ads", "search", "pen", "camera", "layers"];

const CASE_ORDER = [
  "catch-a-trip",
  "fimitee",
  "the-arboreal-resort",
  "shopglobal",
  "taurus-group",
  "exaltride",
  "house-of-seya",
  "my-notice-track",
  "deham-naturecure",
  "codingzen",
  "azzir-events-azee",
  "dp-white-banddhan",
  "revono",
  "lumtor",
  "bodyguard",
  "proprise",
];

const FILTER_BY_INDUSTRY = {
  hospitality: "hospitality",
  travel: "hospitality",
  wellness: "wellness",
  health: "wellness",
  "real estate": "real-estate",
  interiors: "real-estate",
  fashion: "lifestyle",
  luxury: "lifestyle",
  jewellery: "lifestyle",
  automotive: "lifestyle",
  education: "lifestyle",
  financial: "lifestyle",
  events: "lifestyle",
  food: "lifestyle",
  default: "lifestyle",
};

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function coverFor(slug, i = 0) {
  return COVER_BY_SLUG[slug] || COVER_POOL[i % COVER_POOL.length];
}

function parseSection(md, heading) {
  const re = new RegExp(`### ${heading}\\n([\\s\\S]*?)(?=\\n### |\\n---\\n|$)`, "i");
  const m = md.match(re);
  return m ? m[1].trim() : "";
}

function parseBullets(block) {
  return block
    .split("\n")
    .map((l) => l.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
}

function parseMeta(md, key) {
  const re = new RegExp(`\\*\\*${key}:\\*\\*\\s*(.+)`, "i");
  const m = md.match(re);
  return m ? m[1].trim() : "";
}

function filterFor(industry) {
  const lower = (industry || "").toLowerCase();
  for (const [key, filter] of Object.entries(FILTER_BY_INDUSTRY)) {
    if (key !== "default" && lower.includes(key)) return filter;
  }
  return "lifestyle";
}

function outcomeIcons(i) {
  return ["chart", "people", "layers", "spark"][i % 4];
}

function buildCaseStudies() {
  const dir = path.join(PACK, "03_CASE_STUDIES");
  const studies = [];
  let n = 1;

  for (const slug of CASE_ORDER) {
    const file = path.join(dir, slug, "case_study.md");
    if (!fs.existsSync(file)) continue;
    const md = fs.readFileSync(file, "utf8");
    // Strip INTERNAL gate
    const publicMd = md.split(/\n---\n\s*### INTERNAL/)[0];

    const titleMatch = publicMd.match(/^#\s+(.+)\n##\s+(.+)/m);
    const client = titleMatch ? titleMatch[1].trim() : slug;
    const title = titleMatch ? titleMatch[2].trim() : client;
    const industry = parseMeta(publicMd, "Sector") || "Client work";
    const challenge = parseSection(publicMd, "The challenge");
    const strategy = parseSection(publicMd, "The strategy");
    const execution = parseSection(publicMd, "The execution");
    const demonstrate = parseSection(publicMd, "What we can demonstrate");
    const matters = parseSection(publicMd, "Why this matters");

    const execPoints = parseBullets(execution);
    const strategyPoints =
      execPoints.length > 0
        ? execPoints.map((body, i) => ({
            heading: `Execution ${String(i + 1).padStart(2, "0")}`,
            body,
          }))
        : [{ heading: "Approach", body: strategy || "Strategy tailored to the brand challenge." }];

    const resultBodies = [];
    if (demonstrate) resultBodies.push({ heading: "What we can demonstrate", body: demonstrate });
    if (matters) resultBodies.push({ heading: "Why this matters", body: matters });
    if (strategy && resultBodies.length < 2) {
      resultBodies.push({ heading: "Strategic approach", body: strategy });
    }
    while (resultBodies.length < 3) {
      resultBodies.push({
        heading: "Focused delivery",
        body: "Work scoped to the brand’s next priority — clarity, recognition, enquiries or a stronger digital journey.",
      });
    }

    const outcomes = resultBodies.slice(0, 3).map((item, i) => ({
      icon: outcomeIcons(i),
      label: item.heading.length > 42 ? item.heading.slice(0, 40) + "…" : item.heading,
    }));

    // Prefer shorter outcome labels from execution tags
    if (execPoints.length >= 3) {
      outcomes[0].label = execPoints[0].slice(0, 36);
      outcomes[1].label = execPoints[1].slice(0, 36);
      outcomes[2].label = execPoints[2].slice(0, 36);
    }

    studies.push({
      id: slug,
      slug,
      number: String(n).padStart(2, "0"),
      filter: filterFor(industry),
      industry,
      client,
      logo: null,
      showClientBadge: true,
      title,
      summary: strategy || challenge || title,
      image: coverFor(slug, n),
      imageAlt: `${client} project visual`,
      outcomes,
      challenge: {
        title: "Challenge & Context",
        problem: challenge || "Clarify the business problem and the outcome that mattered.",
        bottlenecks: matters || "Align creative, channels and measurement to the commercial intent.",
      },
      strategy: {
        title: "Strategy & Execution",
        intro: strategy || "A connected approach across the disciplines required.",
        points: strategyPoints,
      },
      results: {
        title: "Key Results & Impact",
        items: resultBodies.slice(0, 3),
      },
    });
    n += 1;
  }

  return studies;
}

function buildFinder(projects, workDesk) {
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  // Include limited assignments as lookup stubs
  const limitedPath = path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "limited_assignments.json");
  if (fs.existsSync(limitedPath)) {
    const limited = JSON.parse(fs.readFileSync(limitedPath, "utf8"));
    for (const item of limited) {
      if (!bySlug[item.slug]) bySlug[item.slug] = item;
    }
  }

  const domains = [];
  let coverIdx = 0;

  for (const [domainName, folders] of Object.entries(workDesk)) {
    const meta = DOMAIN_META[domainName] || {
      id: slugify(domainName),
      label: domainName,
      path: domainName,
      icon: "grid",
      blurb: "Explore selected work in this practice.",
    };

    const folderEntries = Object.entries(folders).map(([folderName, slugs], fi) => {
      const projectsCards = slugs.map((slug, pi) => {
        const p = bySlug[slug] || {
          slug,
          name: slug,
          title: slug,
          summary: "Selected Stelora project.",
          industry: folderName,
        };
        const metric =
          p.metricStatus === "reported results"
            ? "Reported results"
            : p.workDesk || folderName || "Project";
        return {
          id: slug,
          title: p.name || p.title || slug,
          tag: (p.industry || folderName || "Work").split(/[&/]/)[0].trim().slice(0, 28),
          metric: String(metric).slice(0, 28),
          summary: p.summary || p.title || p.approach || "Selected client project.",
          cover: coverFor(slug, coverIdx++),
          href: p.caseStudy ? `/case-studies/${p.caseStudy}` : undefined,
        };
      });

      return {
        id: slugify(folderName),
        label: folderName,
        color: FOLDER_COLORS[fi % FOLDER_COLORS.length],
        icon: FOLDER_ICONS[fi % FOLDER_ICONS.length],
        projects: projectsCards,
      };
    });

    domains.push({
      ...meta,
      folders: folderEntries,
    });
  }

  return domains;
}

function writeJsModule(filePath, header, exportName, value) {
  const body = `${header}\n\nexport const ${exportName} = ${JSON.stringify(value, null, 2)};\n`;
  fs.writeFileSync(filePath, body);
}

function copyLogos() {
  const destDir = path.join(ROOT, "public", "content", "brands");
  fs.mkdirSync(destDir, { recursive: true });

  const copies = [
    ["02_CLIENT_PROJECTS/the-arboreal-resort/assets/REFERENCE_logo.png", "arboreal.png"],
    ["02_CLIENT_PROJECTS/dp-white-banddhan/assets/REFERENCE_logo.png", "dp-white.png"],
    ["02_CLIENT_PROJECTS/my-notice-track/assets/REFERENCE_logo_horizontal.png", "my-notice-track.png"],
    ["02_CLIENT_PROJECTS/my-notice-track/assets/REFERENCE_logo_stacked.png", "my-notice-track-stacked.png"],
    ["05_LOGO_ONLY_AND_ONE_OFF/cheese-quake-co/assets/REFERENCE_wordmark.png", "cheese-quake.png"],
    ["05_LOGO_ONLY_AND_ONE_OFF/cheese-quake-co/assets/REFERENCE_primary_mark.png", "cheese-quake-mark.png"],
  ];

  const logos = [];
  for (const [rel, name] of copies) {
    const src = path.join(PACK, rel.replace(/\//g, path.sep));
    if (!fs.existsSync(src)) continue;
    const dest = path.join(destDir, name);
    fs.copyFileSync(src, dest);
    logos.push({ src: `/content/brands/${name}`, alt: name.replace(/\.(png|jpg|jpeg|webp)$/i, ""), name });
  }

  // Keep existing approved logos in ribbon
  const existing = [
    { src: "/content/brands/arboreal.png", alt: "The Arboreal Resort", name: "The Arboreal Resort" },
    { src: "/content/brands/exaltride.png", alt: "ExaltRide", name: "ExaltRide" },
    { src: "/content/brands/carnation-interio.png", alt: "Carnation Interio", name: "Carnation Interio" },
    { src: "/content/brands/brownie-cottage.png", alt: "Brownie Cottage", name: "Brownie Cottage" },
    { src: "/content/brands/akind.png", alt: "Akind Beauty", name: "Akind Beauty" },
    { src: "/content/brands/zen.png", alt: "CodingZen", name: "CodingZen" },
    { src: "/content/brands/dp-white.png", alt: "DP White", name: "DP White" },
    { src: "/content/brands/my-notice-track.png", alt: "My Notice Track", name: "My Notice Track" },
  ].filter((l) => fs.existsSync(path.join(ROOT, "public", l.src.replace(/^\//, "").replace(/\//g, path.sep))));

  return existing;
}

function main() {
  const projects = JSON.parse(
    fs.readFileSync(path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "projects.json"), "utf8")
  );
  const workDesk = JSON.parse(
    fs.readFileSync(path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "work_desk.json"), "utf8")
  );

  // Seed copies for app use (not public/)
  const dataPackDir = path.join(ROOT, "data", "contentPack");
  fs.mkdirSync(dataPackDir, { recursive: true });
  fs.copyFileSync(
    path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "projects.json"),
    path.join(dataPackDir, "projects.json")
  );
  fs.copyFileSync(
    path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "work_desk.json"),
    path.join(dataPackDir, "work_desk.json")
  );
  fs.copyFileSync(
    path.join(PACK, "04_WORK_DESK_AND_DEVELOPER_DATA", "limited_assignments.json"),
    path.join(dataPackDir, "limited_assignments.json")
  );

  const domains = buildFinder(projects, workDesk);
  const finderOut = `/** Stelora work desk — synced from content pack work_desk + projects. */

export const FINDER_DOMAINS = ${JSON.stringify(domains, null, 2)};

export function getDomain(id) {
  return FINDER_DOMAINS.find((d) => d.id === id) || FINDER_DOMAINS[0];
}

export function getFolder(domainId, folderId) {
  const domain = getDomain(domainId);
  return domain.folders.find((f) => f.id === folderId) || null;
}
`;
  fs.writeFileSync(path.join(ROOT, "data", "finderWork.js"), finderOut);

  const studies = buildCaseStudies();
  const filters = [
    { id: "all", label: "All Case Studies" },
    { id: "hospitality", label: "Hospitality" },
    { id: "wellness", label: "Health & Wellness" },
    { id: "real-estate", label: "Real Estate" },
    { id: "lifestyle", label: "Lifestyle" },
  ];

  const caseOut = `/** Case studies listing + detail — synced from content pack drafts. */

export const CASE_STUDIES_HERO = {
  kicker: "Case Studies",
  titleBefore: "Real Strategies. Real",
  titleAccent: "Results.",
  body: "See how Stelora approaches client challenges through strategy, creative execution and measurable reporting.",
  videoLabel: "Discuss a project",
  videoHref: "/contact",
  images: [
    {
      src: "/content/creatives/kenya-unexpected.jpg",
      alt: "Hospitality and travel storytelling",
      className: "cs-hero__shot cs-hero__shot--a",
    },
    {
      src: "/content/creatives/vietnam-movement.jpg",
      alt: "Brand and lifestyle creative",
      className: "cs-hero__shot cs-hero__shot--b",
    },
  ],
};

export const CASE_STUDY_FILTERS = ${JSON.stringify(filters, null, 2)};

export const CASE_STUDIES_DETAILED = ${JSON.stringify(studies, null, 2)};

export const CASE_STUDIES_CTA = {
  titleBefore: "Let's Turn Your Brand Story Into a",
  titleAccent: "Case Study.",
  prompt: "Have a brand challenge?",
  cta: "Let's Talk Strategy",
  href: "/contact",
};

export function getCaseStudy(slug) {
  return CASE_STUDIES_DETAILED.find((item) => item.slug === slug) || null;
}

export function getOtherCaseStudies(slug) {
  return CASE_STUDIES_DETAILED.filter((item) => item.slug !== slug);
}
`;
  fs.writeFileSync(path.join(ROOT, "data", "caseStudiesPage.js"), caseOut);

  const brandLogos = copyLogos();
  const brandOut = `/** Client / portfolio logos for the trust ribbon under the hero. */
export const BRAND_LOGOS = ${JSON.stringify(brandLogos, null, 2)};
`;
  fs.writeFileSync(path.join(ROOT, "data", "brandLogos.js"), brandOut);

  // Homepage featured case studies snapshot for siteContent consumers
  const featured = studies.slice(0, 6).map((s) => ({
    title: s.client,
    industry: s.industry,
    summary: s.summary,
    metrics: s.outcomes.map((o) => o.label),
    image: s.image,
    slug: s.slug,
  }));
  fs.writeFileSync(
    path.join(dataPackDir, "featuredCaseStudies.json"),
    JSON.stringify(featured, null, 2)
  );

  console.log(
    `Synced ${projects.length} projects, ${domains.length} work-desk domains, ${studies.length} case studies, ${brandLogos.length} logos.`
  );
}

main();
