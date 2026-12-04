import { useEffect } from "react";

/**
 * Subtle scroll reveal for elements with the `reveal` class.
 *
 * The pre-rendered HTML shows everything (no JavaScript needed). After the app
 * hydrates, `reveal-ready` is added to <html>, which lets CSS fade elements up
 * as they enter the viewport. Respects prefers-reduced-motion via CSS.
 */
export function useReveal(key: string) {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
