"use client";

import { useState } from "react";

const alternatives = [
  { id: "manual", name: "עבודה ידנית", kind: "במערכות הקיימות" },
  { id: "monday", name: "monday CRM", kind: "מערכת לניהול מכירות", url: "https://monday.com/crm" },
  { id: "make", name: "Make", kind: "פלטפורמת אוטומציה", url: "https://www.make.com/en" },
  { id: "bi", name: "BiAiVision", kind: "פיתוח מערכות AI", url: "https://www.biaivision.com/" },
] as const;

type Alternative = typeof alternatives[number]["id"];
type Row = { label: string; deploy: string } & Record<Alternative, string | true>;

const rows: Row[] = [
  { label: "בניית מערכת לעסק", deploy: "מסכים ותהליכים בהתאמה", manual: "בכלים הקיימים", monday: "התאמת ה־CRM", make: "בניית תרחישים", bi: true },
  { label: "חיבור בין מערכות", deploy: "ממייל ועד הנהלת חשבונות", manual: "העתקה ידנית", monday: "חיבורים ל־CRM", make: true, bi: true },
  { label: "בקשה להצעת מחיר", deploy: "טיוטה מוכנה לאישור", manual: "הכנה ידנית", monday: "מעקב בכרטיס לקוח", make: "לפי התרחיש שנבנה", bi: "חילוץ נתונים לטיוטה" },
  { label: "טיפול בחריגים", deploy: "העברה לאחראי עם הפרטים", manual: "בירור מול הצוות", monday: "משימה בכרטיס הלקוח", make: "לפי כללים שהוגדרו", bi: "שלב לאישור אנושי" },
  { label: "טיפול ביותר לקוחות", deploy: "טיפול אוטומטי בשגרה", manual: "עוד שעות צוות", monday: "אוטומציות מכירה", make: "הרצות נוספות", bi: "עיבוד מסמכים אוטומטי" },
  { label: "בדיקת ביצועים", deploy: "זמן, תפוקה ותיקונים", manual: "מדידה ידנית", monday: "דוחות מכירות", make: "נתוני הרצות", bi: "דוחות מול יעדים" },
  { label: "לפני גיוס נוסף", deploy: "מודדים שעות שהתפנו", manual: "בודקים עומס צוות", monday: "בודקים עומס במכירות", make: "מחשבים זמן תחזוקה", bi: "בודקים מה נשאר לצוות" },
  { label: "מי מטמיע?", deploy: "צוות דיפלוי", manual: "הצוות שלכם", monday: "הצוות או מיישם", make: "הצוות או מיישם", bi: "צוות הפיתוח" },
];

function Check({ label }: { label?: string }) {
  return (
    <span className="comparison-check">
      <img src="/assets/success/check.svg" alt="" width={18} height={18} />
      {label ? <span>{label}</span> : <span className="sr-only">כלול</span>}
    </span>
  );
}

export default function ComparisonSection() {
  const [selected, setSelected] = useState<Alternative>("manual");
  return (
    <section id="workflow-comparison" aria-labelledby="comparison-title" className="bg-[#e7f1fb] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1320px]">
        <header data-reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="comparison-title" className="text-[34px] font-light leading-[1.13] tracking-[-1.3px] text-[#0e2a33] sm:text-[44px] lg:text-[54px]">
            מה מקבלים <strong className="block font-medium">עם מערכת שבנויה לעסק?</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-[650px] text-[18px] leading-[1.5] text-[#45606d] sm:text-[21px]">
            מהכנת הצעת מחיר ועד טיפול בעומס. כך מתחלקת העבודה בין המערכת לצוות שלכם.
          </p>
        </header>
        <div className="compare-controls mt-7">
          <label htmlFor="compare-with">להשוות את דיפלוי מול</label>
          <select id="compare-with" value={selected} onChange={e => setSelected(e.target.value as Alternative)}>
            {alternatives.map(alt => <option key={alt.id} value={alt.id}>{alt.name}</option>)}
          </select>
        </div>
        <div className="workflow-table-wrap">
          <table className="workflow-table">
            <caption className="sr-only">השוואת טיפול בבקשה של לקוח, מהקמה עד מדידת ביצועים</caption>
            <thead><tr>
              <th scope="col" className="criteria-head">שלב בעבודה</th>
              <th scope="col" className="deploy-cell">
                <img src="/assets/brand/deploy-logo-color.svg" width={112} height={30} alt="דיפלוי" />
                <span>מערכת מותאמת עם AI</span>
              </th>
              {alternatives.map(alt => <th key={alt.id} scope="col" className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}><bdi>{alt.name}</bdi><span>{alt.kind}</span></th>)}
            </tr></thead>
            <tbody>{rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="deploy-cell"><Check label={row.deploy} /></td>
              {alternatives.map(alt => <td key={alt.id} className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}>{row[alt.id] === true ? <Check /> : row[alt.id]}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[15px] text-[#49636f]">
          <span>למידע על החלופות</span>
          {alternatives.map(alt => "url" in alt && <a key={alt.id} href={alt.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[#8ca5b4] underline-offset-4"><bdi>{alt.name}</bdi></a>)}
        </div>
        <div data-reveal className="mt-8 text-center"><a href="#contact" className="inline-block rounded-xl bg-gradient-to-t from-[#0180f5] to-[#63a3fe] px-8 py-3.5 text-xl font-medium text-white">לתיאום שיחת מיפוי</a></div>
      </div>
    </section>
  );
}
