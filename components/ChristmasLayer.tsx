"use client";

/**
 * Lightweight festive dress-up for the landing page only.
 * Snow is decorative and disabled under prefers-reduced-motion via CSS.
 */
export default function ChristmasLayer() {
  return (
    <>
      <div className="xmas-lights" aria-hidden="true" />
      <div className="xmas-snowfield" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </>
  );
}
