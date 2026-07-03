"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    n: "01",
    img: "/assets/process/step1.png",
    title: "מיפוי תהליכים ופערים",
    desc: "לפני שמפתחים, מבינים איך העבודה באמת מתנהלת: איפה המידע תקוע, אילו פעולות חוזרות על עצמן, ומה גורם לעיכובים, טעויות וכפילויות.",
  },
  {
    n: "02",
    img: "/assets/process/step2.svg",
    title: "אפיון מערכת מותאמת לעסק",
    desc: "מתרגמים את הצרכים למבנה ברור: מסכים, תפקידים, הרשאות, תהליכים, אוטומציות וחיבורים לכלים שכבר קיימים בארגון.",
  },
  {
    n: "03",
    img: "/assets/process/step3.png",
    title: "פיתוח מערכת ואוטומציות",
    desc: "בונים מערכת פנימית שמרכזת מידע, מחברת בין מחלקות ומחליפה פעולות ידניות בתהליכים חכמים, יציבים וקלים לניהול.",
  },
  {
    n: "04",
    img: "/assets/process/step4.png",
    title: "הטמעה, בדיקות ושיפור",
    desc: "מוודאים שהמערכת עובדת כמו שצריך בשטח: בודקים תהליכים, מתקנים חיכוכים, מדריכים את הצוות ומבצעים התאמות לפי שימוש אמיתי.",
  },
];

function Badge({ n, active }: { n: string; active: boolean }) {
  return (
    <div
      className={`flex size-14 rotate-45 items-center justify-center rounded-[15px] border-4 border-[#0180f5] shadow-sm transition-[background-color,transform] duration-500 ${
        active ? "scale-110 bg-[#0180f5]" : "scale-100 bg-white"
      }`}
    >
      <span
        className={`-rotate-45 text-[28px] font-medium tracking-[-0.66px] transition-colors duration-500 ${
          active
            ? "text-white"
            : "bg-gradient-to-b from-[#6ba8ff] to-[#0180f5] bg-clip-text text-transparent"
        }`}
      >
        {n}
      </span>
    </div>
  );
}

function StepText({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col gap-3 px-2 text-right md:px-10">
      <h3 className="text-[30px] font-medium leading-tight tracking-[-1px] text-[#1e232f] lg:text-[38px]">
        {title}
      </h3>
      <p className="text-[19px] font-light leading-7 tracking-[-0.1px] text-black lg:text-[21px]">
        {desc}
      </p>
    </div>
  );
}

function StepImage({ src }: { src: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[rgba(4,129,245,0.12)] to-transparent">
      <img src={src} alt="" className="block w-full" />
    </div>
  );
}

export default function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fill, setFill] = useState(0); // 0..100, height of the blue progress line
  const [shown, setShown] = useState<boolean[]>(() => steps.map(() => false));
  const [active, setActive] = useState<boolean[]>(() => steps.map(() => false));

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(steps.map(() => true));
      setActive(steps.map(() => true));
      setFill(100);
      return;
    }

    // Progressive line fill tied to scroll position through the timeline.
    const el = timelineRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.5 - rect.top) / rect.height));
      setFill(p * 100);

      // A badge fills only once the progress line has reached its center.
      const fillPx = rect.height * p;
      setActive(
        rowRefs.current.map((r) => {
          if (!r) return false;
          const rr = r.getBoundingClientRect();
          const center = rr.top + rr.height / 2 - rect.top;
          return center <= fillPx;
        }),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Reveal each step row as it enters the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setShown((prev) =>
              prev[idx] ? prev : prev.map((v, i) => (i === idx ? true : v)),
            );
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -12% 0px" },
    );
    rowRefs.current.forEach((r) => r && io.observe(r));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="text-center text-[34px] font-light leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[56px]">
          מרעיון לאפליקציה באוויר
          <br />
          <span className="font-medium">ב-4 שלבים טקטיים.</span>
        </h2>

        <div ref={timelineRef} className="relative mt-10 lg:mt-16">
          {/* center line (desktop) — fills as you scroll */}
          <div className="absolute inset-y-0 left-1/2 hidden w-[6px] -translate-x-1/2 overflow-hidden rounded-full bg-[#e8ecf4] md:block">
            <div
              className="w-full rounded-full bg-gradient-to-b from-[#72aaff] to-[#0180f5] transition-[height] duration-200 ease-out"
              style={{ height: `${fill}%` }}
            />
          </div>

          <div className="flex flex-col gap-12 md:gap-4">
            {steps.map((s, i) => {
              const imgFirst = i % 2 === 1;
              const isShown = shown[i];
              const base =
                "transition-all duration-700 ease-out will-change-transform";
              const imgCls = isShown
                ? "opacity-100 translate-x-0 translate-y-0"
                : `opacity-0 translate-y-8 ${imgFirst ? "md:translate-x-12" : "md:-translate-x-12"}`;
              const txtCls = isShown
                ? "opacity-100 translate-x-0 translate-y-0"
                : `opacity-0 translate-y-6 ${imgFirst ? "md:-translate-x-12" : "md:translate-x-12"}`;

              return (
                <div
                  key={s.n}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  data-idx={i}
                  className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6"
                >
                  {/* mobile badge */}
                  <div className="flex justify-center md:hidden">
                    <Badge n={s.n} active={active[i]} />
                  </div>

                  {imgFirst ? (
                    <div className={`${base} ${imgCls}`}>
                      <StepImage src={s.img} />
                    </div>
                  ) : (
                    <div
                      className={`order-2 md:order-none ${base} delay-150 ${txtCls}`}
                    >
                      <StepText title={s.title} desc={s.desc} />
                    </div>
                  )}

                  <div className="hidden md:flex md:justify-center">
                    <Badge n={s.n} active={active[i]} />
                  </div>

                  {imgFirst ? (
                    <div className={`${base} delay-150 ${txtCls}`}>
                      <StepText title={s.title} desc={s.desc} />
                    </div>
                  ) : (
                    <div className={`${base} ${imgCls}`}>
                      <StepImage src={s.img} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-6 py-4 text-center text-[18px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 sm:px-10 sm:text-[20px] lg:text-[22px]"
          >
            לבדיקת התאמה עבור המיזם שלך »
          </a>
        </div>
      </div>
    </section>
  );
}
