"use client";

import { useState } from "react";

const alternatives = [
  { id: "manual", name: "עבודה ידנית", kind: "במערכות הקיימות" },
  { id: "monday", name: "monday CRM", kind: "מערכת לניהול מכירות", url: "https://monday.com/crm" },
  { id: "make", name: "Make", kind: "פלטפורמת אוטומציה", url: "https://www.make.com/en" },
  { id: "bi", name: "BiAiVision", kind: "פיתוח מערכות AI", url: "https://www.biaivision.com/" },
] as const;

type Alternative = typeof alternatives[number]["id"];
type Row = { label: string; deploy: string } & Record<Alternative, string>;

const rows: Row[] = [
  {
    label: "מי מקים את התהליך?",
    deploy: "אנחנו ממפים עם הצוות, בונים את הסוכן ומטמיעים אותו בעסק.",
    manual: "הצוות מחלק משימות ועובד בכלים שכבר יש לו.",
    monday: "הצוות או מיישם מתאימים את ה־CRM למכירות.",
    make: "הצוות או מיישם בונים תרחיש בעורך חזותי.",
    bi: "בית הפיתוח בונה מערכת AI לפי צורכי העסק.",
  },
  {
    label: "נכנסה בקשה מלקוח",
    deploy: "הסוכן קורא את הבקשה, בודק פרטים ומכין הצעה לאישור.",
    manual: "עובד קורא את המייל, מחפש מחיר ומכין הצעה.",
    monday: "ההתכתבות מתועדת בכרטיס והסוכנים מסייעים במעקב.",
    make: "מייל יכול להפעיל רצף של פעולות שהוגדר מראש.",
    bi: "המערכת יכולה לחלץ נתונים ממסמך וליצור טיוטה.",
  },
  {
    label: "העבודה עוברת בין מערכות",
    deploy: "אנחנו מחברים למשל בין תיבת המייל, המחירון וכרטיס הלקוח.",
    manual: "העובד עובר בין חלונות ומעתיק את הפרטים.",
    monday: "מחברים את כלי המכירה והתקשורת ל־CRM.",
    make: "מחברים אפליקציות ומגדירים איזה מידע עובר ביניהן.",
    bi: "משלבים נתונים ופעולות כחלק מהמערכת שנבנתה.",
  },
  {
    label: "חסר מחיר או נדרש אישור",
    deploy: "הסוכן מעביר לאחראי את הבקשה ומציין בדיוק מה חסר.",
    manual: "העובד מזהה את החוסר ומברר מול האחראי.",
    monday: "הצוות מטפל בחריג מתוך כרטיס הלקוח או המשימות.",
    make: "המיישם מגדיר מסלול חלופי והתראה למקרה כזה.",
    bi: "אפשר להוסיף אישור אנושי כשלב בתהליך.",
  },
  {
    label: "היקף הפניות עולה",
    deploy: "הסוכן מכין את הבקשות הרגילות. הצוות מתפנה לאישורים ולחריגים.",
    manual: "כל בקשה נוספת דורשת עוד זמן מאחד העובדים.",
    monday: "אוטומציות המכירה מפחיתות את עבודת התיעוד והמעקב.",
    make: "בקשות נוספות מפעילות שוב את התרחיש שנבנה.",
    bi: "אפשר להעביר סריקה ועיבוד של מסמכים למערכת.",
  },
  {
    label: "איך בודקים ביצועים?",
    deploy: "משווים זמן עובד לבקשה, כמות שטופלה ותיקונים שנדרשו.",
    manual: "דוגמים תיקים וסופרים ידנית כמה זמן הושקע.",
    monday: "לוחות המכירות מרכזים פעילות, עסקאות ותחזית.",
    make: "היסטוריית הרצות מציגה ביצועים ותקלות בתרחיש.",
    bi: "דשבורדים מציגים מדדים, התראות והתקדמות ליעדים.",
  },
  {
    label: "אפשר לחסוך בגיוס או לצמצם תקן?",
    deploy: "מודדים שעות שהתפנו ומוודאים שהצוות עומד בעומס גם אחרי אישורים ותיקונים.",
    manual: "בודקים כמה בקשות נוספות הצוות הקיים מסוגל לסיים ביום.",
    monday: "מודדים כמה שעות תיעוד ומעקב נחסכו לאנשי המכירות.",
    make: "משווים את שעות העבודה שנחסכו לזמן שמושקע בתחזוקת התרחיש.",
    bi: "בודקים אילו משימות עברו למערכת וכמה בדיקות נשארו לצוות.",
  },
  {
    label: "מתי זה מתאים?",
    deploy: "כשהעבודה מפוזרת בין כלים ורוצים צוות שייקח אחריות על ההטמעה.",
    manual: "כשהמשימה נדירה והטיפול הידני עדיין משתלם.",
    monday: "כשהמטרה העיקרית היא לנהל מכירות ב־CRM אחד.",
    make: "כשיש מי שיבנה ויתחזק את התרחישים בעסק.",
    bi: "כשמחפשים פיתוח מערכת AI עם מסכים ותהליכים מותאמים.",
  },
];

export default function ComparisonSection() {
  const [selected, setSelected] = useState<Alternative>("manual");
  return (
    <section id="workflow-comparison" aria-labelledby="comparison-title" className="bg-[#e7f1fb] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1380px]">
        <header data-reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="comparison-title" className="text-[34px] font-light leading-[1.13] tracking-[-1.3px] text-[#0e2a33] sm:text-[44px] lg:text-[54px]">
            מה משתנה בעסק <strong className="block font-medium">כשסוכן AI מטפל בבקשה?</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-[650px] text-[18px] leading-[1.5] text-[#45606d] sm:text-[21px]">
            קחו בקשה להצעת מחיר. מי קורא אותה, מי בודק את המחיר, וכמה נשאר לצוות לעשות כשנכנסות עוד מאה בקשות?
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
                <span>סוכנים בהטמעה לעסק</span>
              </th>
              {alternatives.map(alt => <th key={alt.id} scope="col" className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}><bdi>{alt.name}</bdi><span>{alt.kind}</span></th>)}
            </tr></thead>
            <tbody>{rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="deploy-cell">{row.deploy}</td>
              {alternatives.map(alt => <td key={alt.id} className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}>{row[alt.id]}</td>)}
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
