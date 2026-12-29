/**
 * Small uppercase eyebrow label used sitewide for section consistency.
 * `index` adds a small chapter number (homepage rhythm).
 */
export default function SectionSticker({
  children,
  className = "",
  center = false,
  onDark = false,
  small = false,
  index,
  as: Tag = "div",
}) {
  const classes = [
    "stelora-sticker",
    center ? "stelora-sticker--center" : "",
    onDark ? "stelora-sticker--on-dark" : "",
    small ? "stelora-sticker--sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes}>
      {index ? (
        <span className="stelora-sticker__index" aria-hidden>
          {index}
        </span>
      ) : (
        <span className="stelora-sticker__star" aria-hidden>
          ✦
        </span>
      )}
      {children}
    </Tag>
  );
}
