"use client";

import { useEffect, useRef } from "react";
import { home, ui } from "@/content/site";
import { clamp, easeOutCubic, lerp, pinProgress, range } from "@/lib/math";
import { onFrame } from "@/lib/scroll";

/**
 * Home hero. A pinned stage of drawn layers, each moved at its own rate by
 * one scroll range, all driven from the site's single rAF loop:
 *
 *   0.00 to 0.16  a veil of dust drifts off the lens
 *   0.04 to 0.42  the light climbs over the horizon, ridges settle
 *   0.08 to 0.30  the headline resolves (tracking closes in, blur clears)
 *   0.30 to 0.52  credentials and brand types arrive
 *   0.78 to 1.00  the ridges climb and swallow the frame, page continues
 *
 * No images: every layer is CSS or SVG in the brand palette.
 * Without JS, or with reduced motion, the stage is a plain static hero
 * (see `html.motion` rules in globals.css).
 */

type LayerName = "sky" | "sun" | "far" | "mid" | "near";

type Mote = { x: number; y: number; r: number; s: number; a: number };

/** Deterministic ridge outline across a 1440 x 400 box, top edge only. */
function ridge(seed: number, base: number, amp: number, steps = 36): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 1440;
    const t = i / steps;
    const y =
      base -
      amp *
        (0.55 * Math.sin(t * Math.PI * 2.1 + seed) +
          0.3 * Math.sin(t * Math.PI * 5.3 + seed * 1.7) +
          0.15 * Math.sin(t * Math.PI * 11.7 + seed * 2.3));
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function Ridge({ seed, base, amp, fill, stroke, strokeOpacity }: { seed: number; base: number; amp: number; fill: string; stroke: string; strokeOpacity: number }) {
  const line = ridge(seed, base, amp);
  return (
    <svg className="hero__ridge-svg" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <polygon points={`0,400 ${line} 1440,400`} fill={fill} />
      <polyline points={line} fill="none" stroke={stroke} strokeOpacity={strokeOpacity} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Hero() {
  const h = home.hero;
  const rootRef = useRef<HTMLElement>(null);
  const layers = useRef<Partial<Record<LayerName, HTMLDivElement>>>({});
  const veilRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const canvas = dustRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sync = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(canvas);

    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const motes: Mote[] = Array.from({ length: 130 }, () => ({
      x: rand(),
      y: rand(),
      r: 0.4 + rand() * 1.5,
      s: 0.3 + rand(),
      a: 0.2 + rand() * 0.6,
    }));

    const set = (name: LayerName, y: number, scale = 1, opacity = 1) => {
      const el = layers.current[name];
      if (!el) return;
      el.style.transform = `translate3d(0, ${y.toFixed(3)}vh, 0) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
    };

    let lastP = -1;
    let lastTime = 0;

    const stop = onFrame((time) => {
      const dt = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 1 / 60;
      lastTime = time;
      const root = rootRef.current;
      if (!root) return;
      const { p, rect } = pinProgress(root);
      if (rect.bottom < 0) return;

      // Dust drifts every frame while any of it is visible.
      const clear = range(p, 0, 0.16);
      const veil = 1 - clear;
      if (veil > 0.001) {
        const w = canvas.clientWidth;
        const hgt = canvas.clientHeight;
        const dpr = canvas.width / Math.max(1, w);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, hgt);
        ctx.fillStyle = "#cfeff0";
        for (const m of motes) {
          m.x += 0.006 * m.s * dt;
          m.y -= 0.004 * m.s * dt;
          if (m.x > 1) m.x -= 1;
          if (m.y < 0) m.y += 1;
          ctx.globalAlpha = m.a * veil;
          ctx.beginPath();
          ctx.arc(m.x * w, (m.y - p * 0.6) * hgt, m.r * (1 + p * 4), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (canvas.style.opacity !== "0") {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;

      const exit = range(p, 0.78, 1);
      const settle = easeOutCubic(range(p, 0, 0.42));

      // Veil clears upward.
      const veilEl = veilRef.current!;
      veilEl.style.opacity = veil.toFixed(3);
      veilEl.style.transform = `translate3d(0, ${(-clear * 20).toFixed(2)}vh, 0) scale(${(1 + clear * 0.2).toFixed(4)})`;
      veilEl.style.visibility = veil < 0.001 ? "hidden" : "visible";
      canvas.style.opacity = veil.toFixed(3);

      // Far to near, each faster than the one behind it.
      set("sky", lerp(0, -6, p), lerp(1.12, 1, settle));
      const rise = easeOutCubic(range(p, 0.04, 0.42));
      set("sun", lerp(30, 0, rise) - exit * 10, lerp(0.9, 1, rise));
      set("far", lerp(8, 0, settle) - exit * 22);
      set("mid", lerp(16, 0, settle) - exit * 46);
      const near = easeOutCubic(range(p, 0.06, 0.48));
      set("near", lerp(26, 0, near) - exit * 92);

      // Headline: tracking closes in, blur clears.
      const tIn = easeOutCubic(range(p, 0.08, 0.3));
      const head = headRef.current!;
      head.style.opacity = tIn.toFixed(3);
      head.style.letterSpacing = `${lerp(0.22, -0.025, tIn).toFixed(4)}em`;
      head.style.filter = tIn < 0.99 ? `blur(${((1 - tIn) * 10).toFixed(2)}px)` : "none";
      kickerRef.current!.style.opacity = range(p, 0.12, 0.26).toFixed(3);

      // Details arrive, then the whole block lifts out as the ridges climb.
      const dIn = easeOutCubic(range(p, 0.3, 0.52));
      const detail = detailRef.current!;
      detail.style.opacity = dIn.toFixed(3);
      detail.style.transform = `translate3d(0, ${lerp(3, 0, dIn).toFixed(2)}vh, 0)`;
      const content = contentRef.current!;
      content.style.transform = `translate3d(0, ${(lerp(4, 0, settle) - exit * 30).toFixed(2)}vh, 0)`;
      content.style.opacity = (1 - range(p, 0.78, 0.88)).toFixed(3);

      // HUD readouts.
      hudRef.current!.style.opacity = (range(p, 0.04, 0.14) * (1 - range(p, 0.76, 0.86))).toFixed(3);
      yearRef.current!.textContent = String(2016 + Math.round(clamp(range(p, 0.08, 0.6)) * 10));
    });

    return () => {
      stop();
      ro.disconnect();
    };
  }, []);

  const layerRef = (name: LayerName) => (el: HTMLDivElement | null) => {
    if (el) layers.current[name] = el;
  };

  return (
    <section ref={rootRef} className="hero" aria-labelledby="hero-headline">
      <div className="hero__stage">
        <div ref={layerRef("sky")} className="hero__layer hero__sky" aria-hidden="true" />
        <div ref={layerRef("sun")} className="hero__layer hero__sun-wrap" aria-hidden="true">
          <div className="hero__sun" />
          <svg className="hero__rings" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
            <circle cx="100" cy="100" r="62" />
            <circle cx="100" cy="100" r="78" />
            <circle cx="100" cy="100" r="96" />
          </svg>
        </div>
        <div ref={layerRef("far")} className="hero__layer hero__ridge hero__ridge--far" aria-hidden="true">
          <Ridge seed={1.3} base={170} amp={70} fill="#0f2729" stroke="#85CED1" strokeOpacity={0.35} />
        </div>
        <div ref={layerRef("mid")} className="hero__layer hero__ridge hero__ridge--mid" aria-hidden="true">
          <Ridge seed={4.1} base={220} amp={60} fill="#0b1b1d" stroke="#85CED1" strokeOpacity={0.22} />
        </div>
        <div ref={layerRef("near")} className="hero__layer hero__ridge hero__ridge--near" aria-hidden="true">
          <Ridge seed={2.7} base={270} amp={48} fill="#070c0d" stroke="#85CED1" strokeOpacity={0.14} />
          <div className="hero__apron" />
        </div>

        <div ref={contentRef} className="hero__content container">
          <p ref={kickerRef} className="kicker">{h.kicker}</p>
          <h1 ref={headRef} id="hero-headline" className="h1 hero__headline">
            {h.headline}
          </h1>
          <div ref={detailRef} className="hero__detail">
            <ul className="hero__creds">
              {h.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="hero__types">
              {h.brandTypes.map((t, i) => (
                <span key={t}>
                  <span className="hero__type">{t}</span>
                  {i < h.brandTypes.length - 1 && <span className="hero__sep"> · </span>}
                </span>
              ))}
            </p>
            <p className="caption hero__footnote">{h.footnote}</p>
          </div>
        </div>

        {/* Dust on the lens. Only shown when motion is allowed. */}
        <div ref={veilRef} className="hero__veil" aria-hidden="true">
          <div className="hero__veil-text">
            <p className="kicker">{h.kicker}</p>
            <p className="hero__veil-cue">
              {ui.scroll}
              <span className="hero__bounce">↓</span>
            </p>
          </div>
        </div>
        <canvas ref={dustRef} className="hero__dust" aria-hidden="true" />

        {/* HUD readouts. */}
        <div ref={hudRef} className="hero__hud" aria-hidden="true">
          <div className="hero__brackets" />
          <div className="hero__hud-bl">
            <p>
              <span ref={yearRef} className="hero__hud-accent">2026</span>
            </p>
            <p className="hero__hud-dim">{ui.hudYearLabel}</p>
          </div>
          <div className="hero__hud-tr">
            <p>{ui.hudPlace}</p>
            <p className="hero__hud-dim">{ui.hudCoords}</p>
          </div>
          <div className="hero__hud-br">
            {ui.scroll} <span className="hero__bounce">↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
