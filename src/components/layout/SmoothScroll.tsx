import { useEffect } from "react";
import "lenis/dist/lenis.css";

/**
 * Eases mouse-wheel and in-page anchor scrolling on desktop. The page still scrolls natively
 * (scrollbar, keyboard, touch and position: sticky are untouched). Loaded after first paint and
 * skipped for touch devices, reduced motion and Save-Data.
 */
export function SmoothScroll() {
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (
      connection?.saveData ||
      !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    let cancelled = false;
    let destroy: (() => void) | undefined;
    void import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
        destroy = () => lenis.destroy();
      })
      .catch(() => {
        // Native scrolling keeps working if the chunk fails to load.
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return null;
}
