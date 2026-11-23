"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "@/components/icons";


type Stat = { value: string; label: string };
type Slide = {
  image: string;
  alt: string;
  heading: string;
  bullets: string[];
  // Stats are authored right→left (the first item renders rightmost in the RTL
  // row), matching the design order left→right at the end of the array.
  stats: Stat[];
};

const slides: Slide[] = [
  {
    "image": "/assets/success/dashboard.png",
    "alt": "ממשק הקמפיינים של Dipy",
    "heading": "Dipy · ניהול קמפיין\nמהבריף ועד התוכן",
    "bullets": [
      "המותג מפרסם בריף ומקבל הצעות מיוצרים.",
      "היוצרים והמותג מתאמים את העבודה באותה מערכת."
    ],
    "stats": [
      {
        "value": "בריף",
        "label": "מגדירים מה מצלמים"
      },
      {
        "value": "התאמה",
        "label": "בוחרים יוצרים"
      },
      {
        "value": "תוכן",
        "label": "מנהלים את ההפקה"
      }
    ]
  },
  {
    "image": "/assets/success/remi.png",
    "alt": "ניהול יומן ותזכורות ב־Remi",
    "heading": "Remi · מהודעה בוואטסאפ\nלאירוע ביומן",
    "bullets": [
      "כותבים לרמי מה לזכור ומתי.",
      "הפגישה מתווספת ליומן והתזכורת מגיעה בוואטסאפ."
    ],
    "stats": [
      {
        "value": "הודעה",
        "label": "כותבים לרמי"
      },
      {
        "value": "יומן",
        "label": "שומרים את המועד"
      },
      {
        "value": "תזכורת",
        "label": "מקבלים עדכון"
      }
    ]
  },
  {
    "image": "/assets/success/adtool.png",
    "alt": "מסך יצירת מודעות ב־Craftad",
    "heading": "Craftad · מבריף שיווקי\nלטיוטת מודעה",
    "bullets": [
      "הצוות בוחר קהל ומסר ומקבל טיוטת מודעה.",
      "את הגרפיקה והנוסח אפשר לערוך לפני הפרסום."
    ],
    "stats": [
      {
        "value": "קהל",
        "label": "מגדירים למי פונים"
      },
      {
        "value": "מסר",
        "label": "בוחרים מה לומר"
      },
      {
        "value": "טיוטה",
        "label": "עורכים את המודעה"
      }
    ]
  }
];

export default function SuccessStories() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const n = slides.length;
  const slide = slides[active];
  const enterClass =
    direction === 1 ? "success-slide-enter-next" : "success-slide-enter-prev";

  const goTo = (index: number) => {
    if (index === active) return;
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };
  const next = () => {
    setDirection(1);
    setActive((i) => (i + 1) % n);
  };
  const prev = () => {
    setDirection(-1);
    setActive((i) => (i - 1 + n) % n);
  };

  // auto-advance every 6s, paused while the pointer is over the card
  const paused = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) {
        setDirection(1);
        setActive((i) => (i + 1) % n);
      }
    }, 6000);
    return () => clearInterval(id);
  }, [n]);

  return (
    <section className="bg-white px-4 pb-14 pt-6 sm:pb-20 sm:pt-8 lg:pt-10">
      {/* contained dark rounded card on the white page (Figma node 209:14185) */}
      <div
        className="relative mx-auto max-w-[1354px] overflow-hidden rounded-[28px] bg-[#0b242d] px-4 py-10 sm:px-6 sm:py-16 lg:px-12 lg:py-20"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        {/* leaf watermarks — top-left (leaf2 = Group 11283) and bottom-right
            (leaf1 = Group 11282), placed at the Figma frame coordinates. The
            0.12 opacity is baked into the SVGs, so no extra opacity here. */}
        <img loading="lazy" decoding="async"
          src="/assets/success/leaf2.svg"
          alt=""
          className="pointer-events-none absolute left-[-269px] top-[-462px] h-[813px] w-[443px]"
        />
        <img loading="lazy" decoding="async"
          src="/assets/success/leaf1.svg"
          alt=""
          className="pointer-events-none absolute bottom-[-376px] right-[-174px] h-[489px] w-[490px]"
        />

        <div className="relative mx-auto max-w-[1200px]">
          {/* heading */}
          <div
            data-reveal
            className="mx-auto flex max-w-[760px] flex-col items-center gap-3 text-center lg:max-w-none"
          >
            <span className="rounded-[12px] bg-[#c3e3ff] px-6 py-2.5 text-[32px] font-medium leading-none tracking-[-1.2px] text-[#0e2a33] sm:rounded-[14px] sm:px-8 sm:py-3 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3.5 lg:text-[52px]">
              מתיק העבודות
            </span>
            <h2 className="text-[30px] font-light leading-tight tracking-[-1.4px] text-white sm:text-[38px] lg:whitespace-nowrap lg:text-[58px]">
              כך נראית העבודה בתוך המערכת
            </h2>
          </div>

          {/* body — image on the right, text on the left (RTL flex-row). The
              image drives the row height; the text column stretches to match. */}
          <div
            data-reveal
            style={{ transitionDelay: "120ms" }}
            className="mt-8 flex flex-col items-center justify-center gap-9 sm:mt-14 lg:flex-row lg:items-stretch"
          >
            {/* dashboard mockup — fixed box (design 528×353) with object-cover
                so all three slides render at exactly the same size. */}
            <div className="w-full shrink-0 lg:w-auto">
              <img loading="lazy" decoding="async"
                key={`img-${active}`}
                src={slide.image}
                alt={slide.alt}
                className={`block aspect-[528/353] w-full max-w-full rounded-[16px] object-cover shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] lg:w-[528px] ${enterClass}`}
              />
            </div>

            {/* text + stats — items-start right-aligns in this RTL column, so
                the heading, bullets and stats all share the same right edge.
                justify-between pins the heading to the top and the stats to the
                bottom, aligning with the image's top/bottom edges. */}
            <div className="flex w-full max-w-[607px] flex-col items-start gap-8 text-right lg:min-h-[353px] lg:justify-between lg:gap-0">
              <div
                key={`text-${active}`}
                className={`flex min-h-[132px] w-full flex-col items-start gap-2 sm:min-h-[152px] lg:min-h-[180px] ${enterClass}`}
                style={{ animationDelay: "80ms" }}
              >
                <h3 className="max-w-[460px] text-[26px] font-medium leading-tight tracking-[-1.2px] text-white sm:max-w-[540px] sm:text-[32px] lg:max-w-[640px] lg:text-[44px]">
                  {slide.heading.includes("\n")
                    ? slide.heading.split("\n").map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))
                    : slide.heading}
                </h3>
                {/* Bullets right-aligned via text-align (robust regardless of
                    flex direction). Each bullet is an inline-flex group pinned
                    to the column's right edge, with the check on the right.
                    min-h reserves two rows so single-bullet slides don't shrink. */}
                <ul className="min-h-[64px] w-full space-y-2 text-right lg:min-h-[88px]">
                  {slide.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-[19px] tracking-[-0.54px] text-[#e8e8e8] lg:text-[21px]"
                    >
                      <span
                        dir="rtl"
                        className="inline-flex items-center gap-2 align-middle"
                      >
                        <img loading="lazy" decoding="async"
                          src="/assets/success/check.svg"
                          alt=""
                          className="size-[18px] shrink-0"
                        />
                        <span>{b}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid min-h-[212px] w-full grid-cols-2 gap-3 sm:min-h-[248px] sm:gap-4 lg:flex lg:min-h-[118px] lg:flex-wrap lg:justify-end">
                {slide.stats.map((s, i) => (
                  <div
                    key={`${active}-${s.label}`}
                    className={`flex h-[100px] flex-col justify-center gap-1 rounded-lg border border-[#4298fb] bg-[rgba(125,194,255,0.12)] px-5 text-right text-white backdrop-blur-[5px] sm:h-[118px] lg:w-[181px] lg:flex-none ${i === 2 ? "col-span-2 lg:col-span-1" : ""} ${enterClass}`}
                    style={{ animationDelay: `${160 + i * 70}ms` }}
                  >
                    <p
                      dir="rtl"
                      className="text-[30px] font-medium leading-none tracking-[-1px] sm:text-[36px] lg:text-[40px]"
                    >
                      {s.value}
                    </p>
                    <p className="text-[18px]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* carousel controls — dir=ltr so the arrows sit deterministically:
              «next» (renders «<») on the left, «prev» (renders «>») on the right,
              and the dots run slide-3 … slide-1 left→right (active slide 1 is the
              rightmost dot), matching the design.
              NB: the icon components are named inversely to what they draw —
              ArrowRight renders «<» and ArrowLeft renders «>». */}
          <div dir="ltr" className="mt-10 flex items-center justify-center gap-4 sm:mt-12 sm:gap-8">
            <button
              type="button"
              onClick={next}
              aria-label="הבא"
              className="flex size-10 items-center justify-center rounded-xl bg-[#eeeee9] text-[#0b242d] transition hover:bg-white"
            >
              <ArrowRight className="size-6" />
            </button>
            <div className="flex items-center gap-2.5">
              {slides
                .map((_, i) => i)
                .reverse()
                .map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`שקופית ${i + 1}`}
                    aria-current={i === active}
                    className={`h-[3px] w-8 rounded-full sm:w-14 transition ${
                      i === active
                        ? "bg-gradient-to-r from-[#0180f5] to-[#72aaff]"
                        : "bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
            </div>
            <button
              type="button"
              onClick={prev}
              aria-label="הקודם"
              className="flex size-10 items-center justify-center rounded-xl bg-[#eeeee9] text-[#0b242d] transition hover:bg-white"
            >
              <ArrowLeft className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
