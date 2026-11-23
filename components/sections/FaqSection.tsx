"use client";

import { useState } from "react";

const faqs = [
  {
    "q": "אתם בונים גם מערכת שלמה לעסק?",
    "a": "כן. אנחנו בונים מערכת סביב העבודה שלכם, עם מסכים, הרשאות וחיבורים לכלים הקיימים. בתוך התהליך משלבים סוכני AI, למשל לקריאת הזמנות, להכנת הצעות או להתאמת תקבולים."
  },
  {
    "q": "מה סוכן AI יכול לעשות בתוך המערכת שלנו?",
    "a": "למשל, לקרוא הזמנה שהגיעה כקובץ במייל, לזהות פריטים וכמויות ולפתוח טיוטת הזמנה במערכת. אתם קובעים מה הסוכן רשאי לעדכן ומתי הוא מעביר את הטיפול לאדם."
  },
  {
    "q": "אפשר לשלב כמה סוכנים באותו תהליך?",
    "a": "כן. למשל, סוכן אחד מחלץ פריטים מהזמנה במייל, ושני בודק אותם מול המלאי. אם חסר פריט, הצוות מקבל את ההזמנה ואת הפער לטיפול."
  },
  {
    "q": "נצטרך להחליף את המערכות שלנו?",
    "a": "אפשר להטמיע סוכן גם במערכת קיימת. בשיחת המיפוי בודקים מה הכלים שלכם מאפשרים, ואם צריך לפתח חיבור או מערכת ייעודית."
  },
  {
    "q": "מה קורה בשיחת המיפוי?",
    "a": "תביאו תהליך אחד מהשגרה. נבדוק איפה הוא נעצר, מה המערכת יכולה לעשות ואיפה AI יעזור לצוות. לפני הפיתוח מסכמים יחד איך נמדוד את החיסכון בזמן או בכסף."
  },
  {
    "q": "מי יוכל לראות את הנתונים?",
    "a": "באפיון מגדירים יחד מי צריך לצפות במידע ומי רשאי לערוך אותו. לפני הפיתוח מסכמים גם בעלות, אחריות ותחזוקה."
  }
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-6 text-[#0180f5] transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
      aria-hidden
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[rgba(220,236,249,0.55)] to-white py-14 lg:py-24">
      <div className="mx-auto max-w-[960px] px-6">
        <h2 data-reveal className="mb-8 text-center text-[34px] font-medium tracking-[-0.6px] text-[#0e2933] lg:text-[52px]">
          שאלות שבעלי עסקים שואלים
        </h2>

        <div className="flex flex-col gap-2.5">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
                className="overflow-hidden rounded-[12px] bg-white shadow-[0_4px_20px_-12px_rgba(13,38,76,0.15)]"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-5 text-right sm:gap-4 sm:px-6 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <span className="flex-1 text-right text-[20px] font-medium leading-snug tracking-[-0.1px] text-[#222] sm:text-[22px] lg:text-[26px]">
                    {item.q}
                  </span>
                  <span className="shrink-0">
                    <ChevronIcon open={isOpen} />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-wrap px-4 pb-6 text-right text-[18px] font-light leading-7 tracking-[-0.1px] text-[#0e2933] sm:px-6 sm:pb-7 sm:text-[19px] lg:text-[19px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
