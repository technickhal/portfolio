"use client";

import { useEffect, useRef, useState } from "react";

type Episode = { name: string; meta: string[] };
type Labels = { label: string; previous: string; next: string; pause: string; play: string; goTo: string };

const INTERVAL_MS = 6000;

/** Rotating Discover Dialogues episodes. Pauses on hover, on focus, and when the visitor prefers reduced motion. */
export function EpisodeCarousel({ items, labels }: { items: Episode[]; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [manual, setManual] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rotating = playing && !held && !reduced;

  useEffect(() => {
    if (!rotating) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % items.length), INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [rotating, items.length]);

  const go = (i: number) => {
    setManual(true);
    setIndex((i + items.length) % items.length);
  };

  return (
    <div
      className="carousel"
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setHeld(false);
      }}
      data-reveal
    >
      <div className="carousel__stage" aria-live={rotating || !manual ? "off" : "polite"}>
        {items.map((e, i) => (
          <article
            key={e.name}
            className="carousel__slide"
            data-active={i === index ? "true" : undefined}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${items.length}`}
            aria-hidden={i === index ? undefined : true}
          >
            <h3 className="carousel__name">{e.name}</h3>
            <p className="episode__meta">
              {e.meta.map((m) => (
                <span key={m} className={m.endsWith("views") ? "accent" : undefined}>
                  {m}
                </span>
              ))}
            </p>
          </article>
        ))}
      </div>

      <div className="carousel__controls">
        <button type="button" className="carousel__btn" onClick={() => go(index - 1)} aria-label={labels.previous}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
            <path d="M15 9H4M8 4.5 3.5 9 8 13.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {!reduced && (
          <button
            type="button"
            className="carousel__btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? labels.pause : labels.play}
          >
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <path d="M6.5 4v10M11.5 4v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <path d="M6 4.2v9.6L13.5 9z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
        <button type="button" className="carousel__btn" onClick={() => go(index + 1)} aria-label={labels.next}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
            <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <ol className="carousel__dots">
          {items.map((e, i) => (
            <li key={e.name}>
              <button
                type="button"
                className="carousel__dot"
                aria-label={`${labels.goTo} ${i + 1}: ${e.name}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
