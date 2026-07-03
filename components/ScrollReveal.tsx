"use client";

import { useEffect } from "react";

/**
 * Mounted once in the layout. Reveals every element marked `data-reveal` as it
 * scrolls into view (driving the fade-up transition in globals.css).
 *
 * Fail-safe: the hidden state in CSS only applies under `html.reveal-enabled`,
 * which is added here AFTER mount. So if this never runs, content stays
 * visible. Elements already on screen are revealed immediately (no flash).
 */
export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (els.length === 0) return;

    const vh = window.innerHeight;
    // Pre-reveal anything already in (or near) the viewport before enabling the
    // hidden state, so above-the-fold sections don't flash out and back in.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("in-view");
    });

    document.documentElement.classList.add("reveal-enabled");

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    els.forEach((el) => {
      if (!el.classList.contains("in-view")) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
