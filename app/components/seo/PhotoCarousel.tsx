"use client";

import { useState } from "react";

export type CarouselPhoto = { src: string; alt: string; fit?: "contain" };

/** How long each photo stays before the next one fades in. */
const SLIDE_MS = 5000;

/**
 * Photos that cross-fade on their own, with progress bars to jump between them.
 * All images are in the HTML, so search engines see every photo and its alt text.
 */
export default function PhotoCarousel({
  photos,
  start = 0,
  className = "",
  eager = false,
}: {
  photos: CarouselPhoto[];
  start?: number;
  className?: string;
  eager?: boolean;
}) {
  const count = photos.length;
  const [idx, setIdx] = useState(count ? start % count : 0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  if (count === 0) return null;

  const go = (i: number) => {
    setIdx((i + count) % count);
    setCycle((c) => c + 1);
  };

  return (
    <div
      className={`pcar ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {photos.map((p, i) => (
        <div key={p.src} className={`pcar-slide${i === idx ? " is-on" : ""}${p.fit === "contain" ? " is-contain" : ""}`}>
          {p.fit === "contain" && (
            // Blurred copy fills the frame behind an image shown whole.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.src} alt="" aria-hidden="true" className="pcar-bg" />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt={p.alt}
            className="pcar-img"
            loading={eager && i === idx ? "eager" : "lazy"}
            fetchPriority={eager && i === idx ? "high" : undefined}
          />
        </div>
      ))}
      {count > 1 && (
        <div className="pcar-bars">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              aria-label={`Show photo ${i + 1} of ${count}`}
              className={`pcar-bar${i === idx ? " is-on" : ""}`}
              onClick={() => go(i)}
            >
              {i === idx ? (
                <span
                  key={cycle}
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={() => go(idx + 1)}
                />
              ) : null}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
