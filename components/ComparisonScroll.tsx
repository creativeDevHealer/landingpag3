"use client";

import { useEffect, useRef, useState } from "react";

export default function ComparisonScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      setCanScroll(el.scrollWidth > el.clientWidth + 8);
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", update);
      };
    }

    // Brief nudge so users notice the table scrolls horizontally.
    const timer = window.setTimeout(() => {
      if (el.scrollWidth <= el.clientWidth + 8) return;
      const nudge = Math.min(72, (el.scrollWidth - el.clientWidth) * 0.12);
      // RTL scroll containers reveal hidden columns to the left with a negative delta.
      const delta =
        getComputedStyle(el).direction === "rtl" ? -nudge : nudge;
      el.scrollBy({ left: delta, behavior: "smooth" });
      window.setTimeout(
        () => el.scrollBy({ left: -delta, behavior: "smooth" }),
        520,
      );
    }, 900);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative mt-12 lg:mt-12">
      {canScroll && (
        <p
          className="mb-3 flex items-center justify-center gap-2 text-center text-[14px] tracking-[-0.2px] text-[#6e7f85] lg:hidden"
          aria-hidden
        >
          <span className="comparison-scroll-chevron">‹</span>
          <span>החליקו לצפייה בהשוואה המלאה</span>
          <span className="comparison-scroll-chevron comparison-scroll-chevron--flip">
            ‹
          </span>
        </p>
      )}

      <div className="relative">
        {canScroll && (
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-40 w-12 bg-gradient-to-r from-[#e7f1fb] via-[#e7f1fb]/80 to-transparent lg:hidden"
            aria-hidden
          />
        )}

        <div
          ref={ref}
          data-reveal
          className="comparison-scroll-track overflow-x-auto overscroll-x-contain px-1 py-14 [-webkit-overflow-scrolling:touch] lg:no-scrollbar"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
