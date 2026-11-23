"use client";

import { useState } from "react";

const faqs = [
  {
    "q": "צריך לדעת מראש איזה פתרון לבקש?",
    "a": "מספיק לדעת מה הייתם רוצים לשפר. אם נשלחות הרבה הצעות ומעט מהן נסגרות, למשל, נבדוק איפה הלקוחות נעצרים ואיזה שינוי יעזור לאנשי המכירות."
  },
  {
    "q": "מה אפשר לבנות איתכם?",
    "a": "לפי הצורך אפשר לחבר בין כלים קיימים, לפתח מערכת לעבודה ייחודית או להטמיע סוכן AI. בשיחת המיפוי נבדוק מה מתאים לתהליך ולצוות שלכם."
  },
  {
    "q": "מה אם התהליך עובר בין כמה מחלקות?",
    "a": "נמפה את המעבר ביניהן. למשל, כשמכירות סוגרות פרויקט, התפעול צריך לדעת מה הובטח והכספים צריכים לדעת מתי לחייב. נבדוק איך המידע הזה מגיע לכל אחד בזמן."
  },
  {
    "q": "נצטרך להחליף את המערכות שלנו?",
    "a": "מתחילים בבדיקת הכלים שאתם כבר עובדים איתם. נבדוק מה אפשר לחבר ל־CRM, ליומן או להנהלת החשבונות, ואיפה יש צורך בפיתוח."
  },
  {
    "q": "איך נקבע אם העבודה הצליחה?",
    "a": "מסכימים מראש מה מודדים ואיך. במחלקת מכירות זה יכול להיות שיעור ההצעות שנסגרות, בכספים מספר הימים עד התשלום, ובתפעול עמידה במועד שהובטח ללקוח."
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
