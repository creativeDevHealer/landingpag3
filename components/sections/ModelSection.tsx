"use client";

import { useState } from "react";

type Card = { title: string; desc: string };
type Sector = { name: string; cards: [Card, Card, Card] };

const graphics = ["/assets/model/graphic-1.svg", "/assets/model/graphic-3.png", "/assets/model/graphic-2.png"];

const sectors: Sector[] = [
  { name: "כלל העסקים", cards: [
    { title: "מכירות · מהצעה לעסקה", desc: "איש המכירות רואה אילו הצעות מחכות לתשובה, מה כל לקוח ביקש ומתי לחזור אליו. כך קל יותר לקדם עסקה שכבר התחילה." },
    { title: "תפעול · לעמוד במועד שהובטח", desc: "הזמנה שמתעכבת מופיעה אצל האחראי עם הסיבה לעיכוב. הצוות יכול לטפל בה ולעדכן את הלקוח עוד לפני שהוא מתקשר." },
    { title: "כספים · לדעת מה צפוי להיכנס", desc: "הנהלת החשבונות רואה יחד מה שולם, מה צפוי להיכנס השבוע ואילו חשבוניות עברו את מועד התשלום. כך ברור למי לפנות קודם." },
  ] },
  { name: "נדל״ן וניהול נכסים", cards: [
    { title: "מכירות · מפנייה לסיור בנכס", desc: "מתעניין משאיר פרטים. הסוכן מציע מועדים לסיור בנכס שביקש לראות, קובע ביומן ומעדכן את כרטיס הלקוח." },
    { title: "שירות דיירים · מתקלה לתיקון", desc: "דייר מדווח על נזילה. נפתחת קריאה עם הנכס והתמונה, מנהל האחזקה מקבל אותה והדייר מקבל עדכון כשהטיפול מסתיים." },
    { title: "כספים · תשלומים לפי נכס", desc: "מנהל הנכסים רואה אילו דמי ניהול שולמו, איזו העברה עוד לא זוהתה ולמי כדאי לשלוח תזכורת." },
  ] },
  { name: "חברות שירות ותחזוקה", cards: [
    { title: "מכירות · הצעה לביקור טכנאי", desc: "בקשה מהמייל כוללת כתובת ותיאור תקלה. הסוכן מכין הצעת מחיר לפי המחירון ומעביר אותה לאישור." },
    { title: "שירות · איפה הטכנאי?", desc: "הלקוח מקבל עדכון מלוח השיבוצים. אם הטכנאי מתעכב, הסדרן רואה למי צריך לתאם מועד חדש." },
    { title: "חיוב · עם סיום העבודה", desc: "דוח ביקור חתום עובר להנהלת החשבונות. הצוות רואה אילו עבודות הסתיימו ועדיין מחכות לחיוב." },
  ] },
  { name: "מרפאות ומכונים", cards: [
    { title: "קבלה · מפנייה לתור", desc: "לקוח מבקש לקבוע תור. המערכת מציעה שעה פנויה לפי סוג הביקור ושומרת את פרטי התיאום ביומן." },
    { title: "שירות · ביטולים ושינויי תור", desc: "התפנה תור למחר. הסוכן מציע אותו לממתינים לפי הסדר, ומעדכן את המזכירות ברגע שהמועד נתפס." },
    { title: "כספים · התאמת תשלום לביקור", desc: "המזכירות רואה אילו ביקורים שולמו ואילו מסמכים חסרים, בלי להשוות ידנית בין היומן למערכת החשבוניות." },
  ] },
  { name: "מסחר והפצה", cards: [
    { title: "מכירות · האם הפריט במלאי?", desc: "נציג מקבל פנייה על מוצר. המערכת בודקת מלאי ומחיר ומכינה הצעה לפי הכמות שהלקוח ביקש." },
    { title: "שירות · איפה המשלוח שלי?", desc: "הסוכן בודק את מצב המשלוח ועונה ללקוח. הזמנה שהגיעה חלקית עוברת לנציג עם רשימת הפריטים החסרים." },
    { title: "כספים · מה סופק ומה חויב?", desc: "תעודות המשלוח מושוות לחשבוניות. הנהלת החשבונות מקבלת לבדיקה הזמנות שסופקו ועדיין לא חויבו." },
  ] },
];

function ModelCard({ card, graphic, delay }: { card: Card; graphic: string; delay: number }) {
  return (
    <article
      data-reveal
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#eef2f7] bg-white shadow-[0_4px_24px_-4px_rgba(14,42,51,0.08)]"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[389/237] w-full shrink-0 bg-gradient-to-b from-[#eef5ff] to-white">
        <img loading="lazy" decoding="async"
          src={graphic}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 bg-white px-6 pb-8 pt-4 text-center sm:px-8 sm:pb-9">
        <h3 className="min-h-[2.5em] text-[22px] font-medium leading-tight tracking-[-0.6px] text-[#0e2a33] sm:text-[24px] lg:text-[26px]">
          {card.title}
        </h3>
        <p className="text-[17px] leading-[1.55] text-[#6e7f85] sm:text-[18px] lg:text-[19px]">
          {card.desc}
        </p>
      </div>
    </article>
  );
}

export default function ModelSection() {
  const [sector, setSector] = useState(sectors[0]);
  return (
    <section id="examples" className="bg-white pb-14 pt-7 sm:pt-10 lg:pb-20 lg:pt-12">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* heading */}
        <div
          data-reveal
          className="mx-auto flex max-w-[760px] flex-col items-center gap-2 text-center"
        >
          <span className="rounded-[12px] bg-[#c3e3ff] px-6 py-2.5 text-[32px] font-medium leading-none tracking-[-1.2px] text-[#0e2a33] sm:rounded-[14px] sm:px-8 sm:py-3 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3.5 lg:text-[52px]">
            דוגמאות מהשטח
          </span>
          <h2 className="text-[30px] font-light leading-tight tracking-[-1.2px] text-[#0e2a33] sm:text-[34px] lg:text-[50px]">
            איך זה נראה בעסק כמו שלכם?
          </h2>
        </div>

        <div className="sector-picker" role="group" aria-label="דוגמאות לפי סוג העסק">
          {sectors.map(item => (
            <button key={item.name} type="button" aria-pressed={sector === item} aria-controls="sector-examples" onClick={() => setSector(item)}>
              {item.name}
            </button>
          ))}
        </div>
        <div id="sector-examples" className="mt-6 grid grid-cols-1 sm:mt-8 gap-6 md:grid-cols-3 md:items-stretch">
          {sector.cards.map((card, i) => (
            <ModelCard key={graphics[i]} card={card} graphic={graphics[i]} delay={i * 80} />
          ))}
        </div>

        {/* CTA */}
        <div data-reveal className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-10 py-4 text-[20px] font-medium text-white shadow-[0_10px_30px_-8px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 lg:text-[22px]"
          >
            לתיאום שיחת מיפוי
          </a>
        </div>
      </div>
    </section>
  );
}
