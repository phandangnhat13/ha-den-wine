import { useEffect } from "react";

/**
 * Reveals every [data-reveal] element once it scrolls into view.
 * Falls back to "everything visible" when reduced motion is requested or
 * IntersectionObserver is unavailable.
 */
export function useReveal(): void {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" },
    );

    els.forEach((el) => {
      // Elements already inside the viewport at load get revealed on the next frame
      // so the transition still plays.
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
