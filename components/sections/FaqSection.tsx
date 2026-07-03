"use client";

import { useState } from "react";

const faqs = [
  {
    q: "כמה עולה לפתח מערכת מותאמת לעסק?",
    a: "העלות משתנה לפי מורכבות התהליכים, כמות המסכים, החיבורים למערכות קיימות ורמת האוטומציה הנדרשת. בשלב הראשון אנחנו ממפים את העבודה הקיימת בעסק, מבינים איפה נשרף זמן, ורק אחרי זה בונים הצעה שמתאימה לצורך האמיתי - בלי לנפח פיתוחים שלא צריך.",
  },
  {
    q: "יש לנו כבר כלים שעובדים, למה בכלל צריך מערכת?",
    a: 'הרבה עסקים עובדים עם אקסלים, וואטסאפים, טפסים, מיילים ומערכות שונות במקביל. זה "עובד", אבל בדרך כלל יוצר כפילויות, טעויות, עבודה ידנית וחוסר שליטה. מערכת מותאמת לא באה להחליף הכל בכוח. היא באה לחבר בין הכלים, לרכז את המידע, ולגרום לתהליכים החשובים לעבוד בצורה ברורה ומהירה יותר.',
  },
  {
    q: "מה אתם בודקים לפני שמפתחים מערכת לעסק?",
    a: "אנחנו בודקים איך העבודה באמת מתנהלת היום: איפה המידע עובר, מי אחראי על מה, אילו פעולות חוזרות על עצמן, איפה יש צווארי בקבוק, ומה גורם לטעויות או עיכובים. רק אחרי שמבינים את התהליך כמו שהוא קורה בפועל, אפשר לבנות מערכת שבאמת חוסכת זמן ולא מוסיפה עוד שכבת עבודה.",
  },
  {
    q: "מה קורה אחרי שהמערכת עולה לאוויר?",
    a: 'העלייה לאוויר היא לא סוף התהליך. אחרי ההשקה אנחנו בודקים איך הצוות משתמש במערכת בפועל, איפה צריך לדייק את הפיצ\'רים, ואילו התאמות יעזרו להכניס אותה לשגרה של העסק. המטרה היא שהמערכת לא תישאר "עוד כלי", אלא תהפוך לחלק טבעי מהעבודה היומיומית.',
  },
  {
    q: "האם אפשר לחבר את המערכת לכלים שכבר קיימים בעסק?",
    a: "ברוב המקרים כן. אפשר לחבר את המערכת לכלים קיימים כמו CRM, טפסים, מערכות דיוור, גיליונות, מערכות סליקה, כלים פנימיים ועוד. המטרה היא לא להתחיל הכל מאפס, אלא לבנות שכבה חכמה שמחברת בין מה שכבר קיים ומייעלת את העבודה סביבו.",
  },
  {
    q: "האם המערכת מתאימה גם לעסק קטן או רק לארגונים גדולים?",
    a: "המערכת מתאימה לכל עסק שיש בו תהליכים שחוזרים על עצמם, מידע שמתפזר בין אנשים, או עבודה ידנית שגוזלת זמן. זה יכול להיות עסק בצמיחה, חברה עם צוות קטן, או ארגון גדול יותר. השאלה היא לא גודל החברה, אלא כמה זמן וכסף הולכים לאיבוד בגלל תהליכים לא מסודרים.",
  },
  {
    q: "תוך כמה זמן אפשר לראות תוצאה?",
    a: 'זה תלוי במורכבות המערכת, אבל הרבה פעמים אפשר להתחיל לראות ערך כבר בשלבים הראשונים: פחות עבודה ידנית, פחות טעויות, יותר סדר במידע ותהליכים ברורים יותר. היעד הוא לא רק "להעלות מערכת", אלא לייצר שינוי אמיתי בדרך שבה העסק מתנהל.',
  },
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
          תמיד שואלים אותנו...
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
                    <p className="whitespace-pre-wrap px-4 pb-6 text-right text-[16px] font-light leading-7 tracking-[-0.1px] text-[#0e2933] sm:px-6 sm:pb-7 sm:text-[17px] lg:text-[19px]">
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
