"use client";

import { useState } from "react";

const measures = [
  { title: "מכירות", description: "משווים כמה פניות הפכו לעסקאות ומה היה מחזור המכירות בתקופות עם היקף לידים דומה." },
  { title: "תפעול", description: "משווים כמה לקוחות אותו צוות שירת בשבוע, כמה שעות הושקעו וכמה הזמנות חזרו לתיקון." },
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
    <section id="improvement" aria-labelledby="improvement-title" className="improvement-section">
      <div className="improvement-layout">
        <div className="improvement-method">
          <header data-reveal>
            <h2 id="improvement-title">איך יודעים <strong>מה השתפר?</strong></h2>
            <p>בוחרים משימה שחוזרת על עצמה. מודדים שבוע עבודה רגיל, ואחרי ההטמעה משווים שבוע עם היקף פניות דומה.</p>
          </header>
          <dl className="improvement-measures">
            {measures.map(measure => <div key={measure.title} data-reveal>
              <dt>{measure.title}</dt>
              <dd>{measure.description}</dd>
            </div>)}
          </dl>
          <p className="staffing-note"><strong>לפני החלטה על גיוס או צמצום תקן,</strong> בודקים כמה שעות התפנו גם בימי עומס ומה עדיין מחייב איש צוות.</p>
        </div>
        <WorkloadCalculator />
      </div>
    </section>
  );
}
