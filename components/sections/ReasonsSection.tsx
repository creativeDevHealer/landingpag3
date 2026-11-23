"use client";

import { useState } from "react";

const measures = [
  { title: "מכירות", description: "משווים כמה זמן עבר מקבלת פנייה למענה ראשון, וכמה דקות איש המכירות השקיע בהכנת ההצעה." },
  { title: "תפעול", description: "סופרים כמה הזמנות הושלמו באותו שבוע, כמה חזרו לתיקון וכמה מהן דרשו התערבות של עובד." },
  { title: "גבייה", description: "בודקים כמה זמן הושקע בהתאמות ובתזכורות, ומה שולם בפועל מתוך החובות שהגיע מועד הפירעון שלהם." },
];

const fields = [
  { key: "volume", label: "בקשות בחודש", min: 1, max: 10000000, step: 1 },
  { key: "before", label: "דקות עובד לבקשה כיום", min: 0.1, max: 100000, step: "any" },
  { key: "after", label: "דקות עובד עם סוכן", min: 0, max: 100000, step: "any" },
  { key: "rate", label: "עלות שעת עובד (₪)", min: 0, max: 100000, step: "any" },
] as const;

const number = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 1 });

function WorkloadCalculator() {
  const [inputs, setInputs] = useState<Record<typeof fields[number]["key"], string>>({ volume: "120", before: "12", after: "4", rate: "80" });
  const valid = fields.every(field => {
    const raw = inputs[field.key];
    const val = Number(raw);
    return raw.trim() !== "" && Number.isFinite(val) && val >= field.min && val <= field.max && (field.key !== "volume" || Number.isInteger(val));
  });
  const difference = Number(inputs.before) - Number(inputs.after);
  const hours = Number(inputs.volume) * difference / 60;
  const results = [
    { value: Math.abs(hours), unit: "שע׳", label: difference < 0 ? "שעות נוספות בחודש" : "שעות שמתפנות בחודש" },
    { value: Math.abs(difference) / Number(inputs.before) * 100, unit: "%", label: difference < 0 ? "יותר זמן עובד לבקשה" : "פחות זמן עובד לבקשה" },
    { value: Math.abs(hours) * Number(inputs.rate), unit: "₪", label: difference < 0 ? "שווי הזמן הנוסף בחודש" : "שווי הזמן שהתפנה בחודש" },
  ];
  return (
    <div className="workload-calc" aria-labelledby="calculator-title">
      <h3 id="calculator-title">כמה שעות צוות זה אצלכם?</h3>
      <p className="calc-intro">התחלנו עם דוגמה של הכנת הצעות מחיר. שנו את המספרים לפי העסק שלכם. בזמן עם סוכן כללו גם בדיקה ותיקונים.</p>
      <div className="calc-inputs">
        {fields.map(field => <label key={field.key} htmlFor={`workload-${field.key}`}>{field.label}
          <input id={`workload-${field.key}`} type="number" inputMode={field.key === "volume" ? "numeric" : "decimal"} min={field.min} max={field.max} step={field.step} dir="ltr" value={inputs[field.key]} onChange={event => setInputs({ ...inputs, [field.key]: event.target.value })} />
        </label>)}
      </div>
      <dl className="calc-results" aria-live="polite" aria-atomic="true">
        {results.map((result, index) => <div key={index}>
          <dt>{result.label}</dt>
          <dd><bdi>{valid ? number.format(result.value) : "—"}</bdi>{valid && <small>{result.unit}</small>}</dd>
        </div>)}
      </dl>
      <p className="calc-footnote">{valid ? "זהו אומדן לשווי שעות העבודה. חיסכון כספי בפועל תלוי בשינוי בהוצאות השכר ובעלות ההטמעה וההפעלה." : "כדי לחשב, הזינו את כל ארבעת הערכים. נדרשים לפחות בקשה אחת בחודש וזמן טיפול נוכחי גדול מאפס."}</p>
    </div>
  );
}

export default function ReasonsSection() {
  return (
    <section id="improvement" aria-labelledby="improvement-title" className="relative overflow-hidden bg-gradient-to-b from-[#6ba6fa] to-[#137cd9] px-4 py-14 sm:px-6 lg:py-20">
      <img loading="lazy" src="/assets/success/leaf1.svg" alt="" className="pointer-events-none absolute -right-28 top-1/3 hidden w-[420px] opacity-10 sm:block" />
      <div className="relative mx-auto max-w-[1080px]">
        <header data-reveal className="mx-auto max-w-[700px] text-center text-[#092b43]">
          <h2 id="improvement-title" className="text-[34px] font-light leading-tight tracking-[-1.2px] sm:text-[44px] lg:text-[54px]">איך יודעים <strong className="font-medium">מה השתפר?</strong></h2>
          <p className="mx-auto mt-4 max-w-[630px] text-[18px] leading-[1.5] sm:text-[21px]">בוחרים משימה שחוזרת על עצמה. מודדים שבוע עבודה רגיל, ואחרי ההטמעה משווים שבוע עם היקף פניות דומה. כך רואים גם מה נהיה מהיר יותר וגם איפה הצוות עדיין נתקע.</p>
        </header>
        <ul className="mt-7 grid gap-3 sm:mt-9 md:grid-cols-3">
          {measures.map(measure => <li key={measure.title} data-reveal className="rounded-[17px] border border-white/50 bg-[#f1f7ff] p-5 text-right text-[#133746] sm:p-6">
            <h3 className="flex items-center gap-2 text-[22px] font-medium"><img src="/assets/success/check.svg" alt="" width={20} height={20} />{measure.title}</h3>
            <p className="mt-2 text-[17px] leading-[1.45] sm:text-[18px]">{measure.description}</p>
          </li>)}
        </ul>
        <p className="mx-auto my-6 max-w-[720px] text-center text-[18px] font-medium leading-[1.5] text-[#082844] sm:my-8 sm:text-[21px]">שוקלים גיוס או צמצום תקן? בודקים כמה שעות התפנו לאורך זמן, כולל בימי עומס, ואילו משימות עדיין מחייבות איש צוות.</p>
        <WorkloadCalculator />
      </div>
    </section>
  );
}
