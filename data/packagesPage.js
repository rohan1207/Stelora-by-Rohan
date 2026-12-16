/** Packages page content — matches Stelora pitch mock. */

export const PACKAGE_HERO = {
  kicker: "Our Packages",
  titleBefore: "Growth Plans Built for",
  titleAccent: "Your Brand.",
  body:
    "No two brands need exactly the same mix of services. We offer focused projects and integrated growth partnerships, with deliverables, production needs, media budgets and reporting agreed in advance.",
  pillars: [
    { id: "strategy", label: "Content & Creative", icon: "bolt" },
    { id: "performance", label: "Performance & Conversion", icon: "chart" },
    { id: "scale", label: "Integrated Growth", icon: "layers" },
  ],
  folderTabs: ["Content & Creative", "Performance", "Integrated Growth", "Brand & Launch"],
};

export const PACKAGE_QUIZ = [
  {
    id: "goal",
    prompt: "What’s your primary growth goal?",
    options: [
      { id: "presence", label: "Build brand presence", weights: { "forme-start": 3, signature: 2, "full-circle": 1 } },
      { id: "leads", label: "Generate qualified leads", weights: { "forme-start": 1, signature: 3, "full-circle": 3 } },
      { id: "sales", label: "Increase sales / conversions", weights: { "forme-start": 0, signature: 3, "full-circle": 3 } },
      { id: "full", label: "Full-funnel growth", weights: { "forme-start": 0, signature: 2, "full-circle": 4 } },
    ],
  },
  {
    id: "budget",
    prompt: "What’s your comfortable monthly budget?",
    options: [
      { id: "b45", label: "Around ₹45K", weights: { "forme-start": 4, signature: 1, "full-circle": 0 } },
      { id: "b55", label: "Around ₹55K", weights: { "forme-start": 1, signature: 4, "full-circle": 1 } },
      { id: "b65", label: "₹65K or more", weights: { "forme-start": 0, signature: 2, "full-circle": 4 } },
      { id: "flex", label: "Flexible — recommend best fit", weights: { "forme-start": 1, signature: 3, "full-circle": 2 } },
    ],
  },
  {
    id: "channels",
    prompt: "Which channels matter most right now?",
    options: [
      { id: "social", label: "Social content & community", weights: { "forme-start": 4, signature: 2, "full-circle": 1 } },
      { id: "ads", label: "Paid ads + lead gen", weights: { "forme-start": 0, signature: 4, "full-circle": 3 } },
      { id: "web", label: "Website + funnel support", weights: { "forme-start": 0, signature: 1, "full-circle": 4 } },
      { id: "mix", label: "A mix of everything", weights: { "forme-start": 1, signature: 3, "full-circle": 4 } },
    ],
  },
  {
    id: "production",
    prompt: "How much content production do you need?",
    options: [
      { id: "light", label: "Light — posts & strategy", weights: { "forme-start": 4, signature: 2, "full-circle": 0 } },
      { id: "reels", label: "Reels + creative cadence", weights: { "forme-start": 1, signature: 4, "full-circle": 2 } },
      { id: "shoots", label: "Shoots, campaigns & polish", weights: { "forme-start": 0, signature: 1, "full-circle": 4 } },
      { id: "unsure", label: "Not sure yet", weights: { "forme-start": 2, signature: 3, "full-circle": 2 } },
    ],
  },
  {
    id: "timeline",
    prompt: "When do you want to get started?",
    options: [
      { id: "asap", label: "As soon as possible", weights: { "forme-start": 2, signature: 3, "full-circle": 3 } },
      { id: "month", label: "In the next 1–2 months", weights: { "forme-start": 2, signature: 3, "full-circle": 2 } },
      { id: "explore", label: "Still exploring options", weights: { "forme-start": 3, signature: 2, "full-circle": 1 } },
      { id: "scale", label: "Ready to scale aggressively", weights: { "forme-start": 0, signature: 2, "full-circle": 4 } },
    ],
  },
];

export const PACKAGE_PLANS = [
  {
    id: "forme-start",
    name: "Content & Creative",
    price: 45000,
    priceLabel: "Scoped",
    period: " proposal",
    featured: false,
    goals: ["presence"],
    budgetMin: 10000,
    budgetMax: 50000,
    features: [
      "Consistent content system",
      "Platform-ready creative",
      "Clear editorial direction",
      "Monthly performance report",
    ],
  },
  {
    id: "signature",
    name: "Performance & Conversion",
    price: 55000,
    priceLabel: "Scoped",
    period: " proposal",
    featured: true,
    badge: "Most Popular",
    goals: ["presence", "leads", "sales"],
    budgetMin: 45000,
    budgetMax: 70000,
    features: [
      "Campaign testing & optimisation",
      "Acquisition efficiency focus",
      "Measurement of actions that matter",
      "Advertising spend separate from fees",
      "Bi-weekly review",
    ],
  },
  {
    id: "full-circle",
    name: "Integrated Growth",
    price: 65000,
    priceLabel: "Scoped",
    period: " proposal",
    featured: false,
    goals: ["leads", "sales", "full"],
    budgetMin: 55000,
    budgetMax: 100000,
    features: [
      "Strategy + content + paid media",
      "Digital experience support",
      "Brand and launch projects by scope",
      "Connected reporting",
      "Priority support",
    ],
  },
];

export const PACKAGE_ADDONS = [
  {
    id: "seo",
    name: "Visibility Engine",
    tag: "SEO",
    priceLabel: "₹35,000 / month",
    icon: "search",
  },
  {
    id: "ads",
    name: "Sales Driver",
    tag: "Paid Ads",
    priceLabel: "₹25,000 / month",
    icon: "megaphone",
  },
  {
    id: "ugc",
    name: "Creator Kit",
    tag: "UGC / Reels",
    priceLabel: "₹12,000 / month",
    icon: "clapper",
  },
  {
    id: "web",
    name: "Website Build",
    tag: "One-time",
    priceLabel: "Custom Quote",
    icon: "globe",
  },
];

export const PACKAGE_COMPARE = {
  columns: [
    { id: "forme-start", label: "Content & Creative" },
    { id: "signature", label: "Performance & Conversion", highlight: true },
    { id: "full-circle", label: "Integrated Growth" },
  ],
  rows: [
    { feature: "Content system & editorial", values: { "forme-start": true, signature: true, "full-circle": true } },
    {
      feature: "Platform-ready creative",
      values: {
        "forme-start": "Core",
        signature: "Expanded",
        "full-circle": "Full mix",
      },
    },
    {
      feature: "Paid media management",
      values: { "forme-start": false, signature: true, "full-circle": true },
    },
    {
      feature: "Acquisition & conversion focus",
      values: { "forme-start": false, signature: true, "full-circle": true },
    },
    {
      feature: "Digital experience support",
      values: { "forme-start": false, signature: false, "full-circle": true },
    },
    {
      feature: "Brand / launch projects",
      values: { "forme-start": "Add-on", signature: "Add-on", "full-circle": "In scope" },
    },
    {
      feature: "Media spend",
      values: {
        "forme-start": "N/A",
        signature: "Separate",
        "full-circle": "Separate",
      },
    },
    {
      feature: "Reporting",
      values: {
        "forme-start": "Monthly",
        signature: "Bi-weekly",
        "full-circle": "Scoped cadence",
      },
    },
  ],
};

export const PACKAGE_STEPS = [
  {
    n: "01",
    title: "Understand",
    body: "Business, audience, category, goals and constraints.",
    icon: "target",
  },
  {
    n: "02",
    title: "Design",
    body: "Positioning, messaging, visual direction and channel plan.",
    icon: "layers",
  },
  {
    n: "03",
    title: "Execute",
    body: "Produce the agreed content, campaigns and experiences.",
    icon: "clapper",
  },
  {
    n: "04",
    title: "Learn",
    body: "Review evidence, resolve gaps and refine the next cycle.",
    icon: "chart",
  },
];

export const PACKAGE_FAQ = [
  {
    q: "Do you work outside Pune?",
    a: "Yes. Stelora works with brands across India and on international-facing digital projects.",
  },
  {
    q: "Can I hire Stelora for just one project?",
    a: "Yes. Logo, production, campaign and web projects can be scoped separately.",
  },
  {
    q: "Is advertising spend included?",
    a: "Media spend and agency fees are generally separated and clarified in the proposal.",
  },
  {
    q: "Do you guarantee sales or ROAS?",
    a: "No. Results depend on the business, product, market, creative, budget, tracking and sales process. We define what to measure and optimise against agreed goals.",
  },
  {
    q: "How do you report performance?",
    a: "Reporting is scoped to the engagement, with clear definitions and measurement periods.",
  },
  {
    q: "Can we see work relevant to our industry?",
    a: "Yes. Explore the project directory and selected case studies.",
  },
];
