/**
 * Homepage instrument dials — "How we work" (client content pack, About → How we work).
 * Deliberately not metrics: the pack forbids invented client totals or founding years.
 */

export const INSTRUMENT_DIAL_SECTION = {
  kicker: "How we work",
  titleBefore: "Four steps.",
  titleAccent: "One loop.",
  body: "We take time to understand the business, then design, execute and learn from what the work actually achieves.",
};

export const INSTRUMENT_DIALS = [
  {
    id: "understand",
    label: "Understand",
    note: "Business, audience, category, goals and constraints.",
    value: 1,
    min: 0,
    max: 4,
    decimals: 0,
    pad: 2,
  },
  {
    id: "design",
    label: "Design",
    note: "Positioning, messaging, visual direction and channel plan.",
    value: 2,
    min: 0,
    max: 4,
    decimals: 0,
    pad: 2,
  },
  {
    id: "execute",
    label: "Execute",
    note: "Produce the agreed content, campaigns and experiences.",
    value: 3,
    min: 0,
    max: 4,
    decimals: 0,
    pad: 2,
  },
  {
    id: "learn",
    label: "Learn",
    note: "Review evidence, resolve gaps and refine the next cycle.",
    value: 4,
    min: 0,
    max: 4,
    decimals: 0,
    pad: 2,
  },
];
