/**
 * Services showcase cards + detailed zigzag practice rows for /services.
 * Copy aligned to content pack services modules.
 */
export const SERVICE_SHOWCASE = [
  {
    id: "social",
    title: "Social Media & Content Strategy",
    client: "Always-on content systems",
    tag: "Social",
    year: "2026",
    href: "#social",
    image: "/content/posts/carousel-1.png",
    alt: "Social media carousel creative",
  },
  {
    id: "performance",
    title: "Performance Marketing",
    client: "Paid growth that converts",
    tag: "Ads",
    year: "2026",
    href: "#performance",
    image: "/content/ads/automobile.png",
    alt: "Performance ad creative",
  },
  {
    id: "branding",
    title: "Branding & Visual Identity",
    client: "Distinct, usable systems",
    tag: "Identity",
    year: "2026",
    href: "#branding",
    image: "/content/creatives/purple-elegance.jpg",
    alt: "Brand identity creative",
  },
  {
    id: "web",
    title: "Website Design & Conversion",
    client: "Clearer journeys",
    tag: "Web",
    year: "2026",
    href: "#web",
    image: "/content/creatives/codingzen.jpg",
    alt: "Website and product creative",
  },
  {
    id: "seo",
    title: "SEO & Editorial Growth",
    client: "Discoverable content",
    tag: "SEO",
    year: "2026",
    href: "#seo",
    image: "/content/posts/carousel-2.png",
    alt: "Editorial and SEO creative",
  },
  {
    id: "production",
    title: "Creative Production",
    client: "Visual storytelling",
    tag: "Production",
    year: "2026",
    href: "#production",
    image: "/content/creatives/honest-conversations.png",
    alt: "Production still",
  },
  {
    id: "linkedin",
    title: "LinkedIn & B2B Communication",
    client: "Credible editorial",
    tag: "B2B",
    year: "2026",
    href: "#linkedin",
    image: "/content/ads/ad-shot-1.png",
    alt: "B2B communication creative",
  },
  {
    id: "launch",
    title: "Launch Campaigns & Offline",
    client: "Teaser to reveal",
    tag: "Launch",
    year: "2026",
    href: "#launch",
    image: "/content/creatives/vietnam-movement.jpg",
    alt: "Launch campaign creative",
  },
];

/** Full practice detail rows (zigzag) — aligned 1:1 with SERVICE_SHOWCASE. */
export const SERVICE_PRACTICES = [
  {
    id: "social",
    index: "01",
    tag: "Social",
    title: "Social Media & Content Strategy",
    summary:
      "Build a recognisable brand voice and a repeatable content system across the platforms that matter.",
    image: "/content/posts/carousel-1.png",
    alt: "Social media carousel creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Editorial calendars",
          "Reels and carousels",
          "Platform-native copy",
          "Community guidance",
          "Founder-led and educational content",
        ],
      },
      {
        title: "Relevant work",
        items: ["Taurus Group", "ShopGlobal", "CodingZen", "House of Seya"],
      },
    ],
    outcomes: ["Clearer brand voice", "Repeatable content cadence", "Platform-native craft"],
  },
  {
    id: "performance",
    index: "02",
    tag: "Ads",
    title: "Performance Marketing",
    summary:
      "Connect paid-media creative and optimisation to meaningful actions across the customer journey.",
    image: "/content/ads/automobile.png",
    alt: "Performance ad creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Meta Ads",
          "Google Ads",
          "Campaign strategy",
          "Lead and purchase optimisation",
          "Audience testing, retargeting and reporting",
        ],
      },
      {
        title: "Relevant work",
        items: ["Catch A Trip", "Fimitee", "The Arboreal Resort"],
      },
    ],
    outcomes: ["Action-focused media", "Creative + audience tests", "Clearer reporting"],
  },
  {
    id: "branding",
    index: "03",
    tag: "Identity",
    title: "Branding & Visual Identity",
    summary: "Create identities that are distinct, consistent and practical to use.",
    image: "/content/creatives/purple-elegance.jpg",
    alt: "Brand identity creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Logo design",
          "Visual systems",
          "Typography and colour direction",
          "Packaging and brand applications",
          "Campaign identity",
        ],
      },
      {
        title: "Relevant work",
        items: ["DP White / Banddhan", "My Notice Track", "Revono", "LÜMTOR"],
      },
    ],
    outcomes: ["Distinct identity", "Practical guidelines", "Consistent applications"],
  },
  {
    id: "web",
    index: "04",
    tag: "Web",
    title: "Website Design & Conversion",
    summary: "Create digital experiences with clearer navigation, content and conversion intent.",
    image: "/content/creatives/codingzen.jpg",
    alt: "Website and product creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "UI/UX design",
          "Landing-page strategy",
          "Website copy",
          "Responsive banners and journey review",
          "Development by agreed scope",
        ],
      },
      {
        title: "Relevant work",
        items: ["ShopGlobal", "Fimitee", "Goosefits (website planning)"],
      },
    ],
    outcomes: ["Clearer journeys", "Stronger conversion intent", "Scoped development"],
  },
  {
    id: "seo",
    index: "05",
    tag: "SEO",
    title: "SEO & Editorial Growth",
    summary: "Build discoverable content around relevant search intent and useful information.",
    image: "/content/posts/carousel-2.png",
    alt: "Editorial and SEO creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Keyword research",
          "Technical audit coordination",
          "Metadata",
          "Article writing",
          "Internal linking and search reporting",
        ],
      },
      {
        title: "Relevant work",
        items: ["The Arboreal Resort", "House of Seya", "CodingZen", "Deham Naturecure"],
      },
    ],
    outcomes: ["Search-led content", "Useful information architecture", "Ongoing reporting"],
  },
  {
    id: "production",
    index: "06",
    tag: "Production",
    title: "Creative Production",
    summary: "Turn strategy into visual stories that feel right for the brand and platform.",
    image: "/content/creatives/honest-conversations.png",
    alt: "Production still",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Creative direction",
          "Video scripts and shoot planning",
          "Editing",
          "Product imagery",
          "UGC coordination and motion graphics",
        ],
      },
      {
        title: "Relevant work",
        items: ["Akind Beauty (one-off shoot)", "DeepCrafts", "Savory Delights", "Taurus Group"],
      },
    ],
    outcomes: ["Platform-fit stories", "Directed production", "Reusable assets"],
  },
  {
    id: "linkedin",
    index: "07",
    tag: "B2B",
    title: "LinkedIn & B2B Communication",
    summary:
      "Make professional expertise accessible and credible through consistent editorial communication.",
    image: "/content/ads/ad-shot-1.png",
    alt: "B2B communication creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Company and founder content",
          "Thought leadership",
          "Educational posts",
          "Corporate carousels",
          "Editorial calendars",
        ],
      },
      {
        title: "Relevant work",
        items: ["Taurus Group", "My Notice Track", "CodingZen", "Deham Naturecure"],
      },
    ],
    outcomes: ["Credible voice", "Consistent editorial", "Founder-led clarity"],
  },
  {
    id: "launch",
    index: "08",
    tag: "Launch",
    title: "Launch Campaigns & Offline Creative",
    summary:
      "Create a consistent message from teaser to reveal and from digital to physical touchpoints.",
    image: "/content/creatives/vietnam-movement.jpg",
    alt: "Launch campaign creative",
    pillars: [
      {
        title: "What we can deliver",
        items: [
          "Launch planning",
          "Print brochures",
          "Event creatives",
          "Launch banners",
          "Packaging applications",
        ],
      },
      {
        title: "Relevant work",
        items: ["LÜMTOR", "BODYGUARD", "Goosefits", "Pride World City Marathon"],
      },
    ],
    outcomes: ["Coherent launch story", "Digital + offline consistency", "Defined scope"],
  },
];
