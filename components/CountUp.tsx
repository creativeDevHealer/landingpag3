"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric value from 0 up to its target the first time it scrolls
 * into view. Accepts the original display string (e.g. "+13M", "₪247K+",
 * "-60%", "2x", "80+") — it splits off a leading prefix and trailing suffix and
 * only animates the numeric core, preserving comma grouping and decimals.
 * Values whose suffix contains a digit (e.g. "1/3") are shown as-is.
 */
type Parsed = {
  prefix: string;
  num: number;
  suffix: string;
  comma: boolean;
  decimals: number;
};

function parse(value: string): Parsed | null {
  const m = value.match(/^(\D*?)([\d.,]+)(.*)$/);
  if (!m) return null;
  const [, prefix, numStr, suffix] = m;
  if (/\d/.test(suffix)) return null; // e.g. "1/3" — leave static
  const num = parseFloat(numStr.replace(/,/g, ""));
  if (Number.isNaN(num)) return null;
  return {
    prefix,
    num,
    suffix,
    comma: numStr.includes(","),
    decimals: (numStr.split(".")[1] || "").length,
  };
}

export default function CountUp({
  value,
  className,
  duration = 1500,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const p = parse(value);
    const el = ref.current;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!p || !el || reduce) {
      setText(value);
      return;
    }

    const fmt = (n: number) => {
      let s = p.decimals ? n.toFixed(p.decimals) : Math.round(n).toString();
      if (p.comma) s = Number(s).toLocaleString("en-US");
      return p.prefix + s + p.suffix;
    };

    setText(fmt(0));
    let raf = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setText(fmt(p.num * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
        else setText(fmt(p.num));
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
