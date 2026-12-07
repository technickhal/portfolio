import Lenis from "lenis";

/**
 * One rAF loop for the whole site. Lenis advances first, then every
 * scroll-driven component reads its own rect and writes styles directly.
 * Nothing goes through React state, so scrolling never re-renders.
 */

type Tick = (time: number) => void;

const subscribers = new Set<Tick>();
let lenis: Lenis | null = null;
let raf = 0;

export function startScroll(smooth: boolean): () => void {
  if (smooth) lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.9 });

  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function onFrame(fn: Tick): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** Jump to the top without easing, for route changes. */
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}
