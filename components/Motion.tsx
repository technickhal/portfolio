"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { resetScroll, startScroll } from "@/lib/scroll";

/**
 * Starts the site's single rAF loop (with Lenis when motion is allowed) and
 * runs the fade-up reveals. `html.motion` is set by an inline script in the
 * layout before first paint, only when the visitor has not asked for
 * reduced motion.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const smooth = document.documentElement.classList.contains("motion");
    return startScroll(smooth);
  }, []);

  useEffect(() => {
    resetScroll();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
