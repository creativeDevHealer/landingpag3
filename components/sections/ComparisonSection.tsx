"use client";

import { useState } from "react";

const groups = [
  { id: "providers", label: "חברות פיתוח והטמעה" },
  { id: "tools", label: "כלים ועבודה ידנית" },
] as const;

const alternatives = [
  { id: "morevision", group: "providers", name: "MoreVision", kind: "מיפוי AiR והטמעת סוכנים", url: "https://morevision.ai/air-ai/" },
  { id: "binovate", group: "providers", name: "Binovate", kind: "מערכות ניהול מבוססות AI", url: "https://binovate.co.il/he" },
  { id: "productive", group: "providers", name: "Productive", kind: "הטמעת AI בארגונים גדולים", url: "https://www.productive.co.il/he" },
  { id: "callex", group: "providers", name: "Callex", kind: "סוכנים קוליים למוקדי שירות ומכירה", url: "https://callex.co.il/industries" },
  { id: "manual", group: "tools", name: "עבודה ידנית", kind: "במערכות הקיימות" },
  { id: "monday", group: "tools", name: "monday CRM", kind: "מערכת לניהול מכירות", url: "https://monday.com/crm" },
  { id: "make", group: "tools", name: "Make", kind: "פלטפורמת אוטומציה", url: "https://www.make.com/en" },
] as const;

type Alternative = (typeof alternatives)[number]["id"];
type Row = { label: string; deploy: string } & Record<Alternative, string>;

const rows: Row[] = [
  {
    label: "למי זה מתאים?", deploy: "עסק שהצוות שלו עמוס בעבודה ידנית",
    morevision: "ארגון שבוחן איפה כדאי להשקיע ב־AI", binovate: "עסק שרוצה לרכז את הניהול במערכת אחת", productive: "ארגון גדול שמטמיע AI במערכות הליבה", callex: "חברה שמקבלת כמות גדולה של שיחות",
    manual: "צוות קטן עם מעט פניות", monday: "צוות שרוצה לנהל את המכירות במקום אחד", make: "צוות שרוצה לחבר בין כלים",
  },
  {
    label: "איך מתחילים?", deploy: "בוחרים משימה ומודדים כמה זמן היא לוקחת",
    morevision: "ממפים תהליכים ומעריכים את החיסכון האפשרי", binovate: "ממפים את האקסלים והמערכות בעסק", productive: "שני מפגשי מיפוי והדגמה על נתוני הארגון", callex: "ממפים שיחות נפוצות במוקד",
    manual: "מחלקים משימות בין אנשי הצוות", monday: "מגדירים את שלבי המכירה", make: "בוחרים פעולה שתפעיל רצף משימות",
  },
  {
    label: "מה מקבלים?", deploy: "מערכת לעסק עם סוכנים שמבצעים משימות",
    morevision: "תוכנית עבודה ואפשרות לפיתוח סוכנים", binovate: "מערכת ניהול בעברית על בסיס מוכן", productive: "פתרון שעובר מפיילוט לשימוש בארגון", callex: "סוכן קולי שמטפל בפניות בטלפון",
    manual: "קבצים ומסכים שהצוות מעדכן", monday: "כרטיסי לקוח, עסקאות ואוטומציות מכירה", make: "תרחישי אוטומציה בין יישומים",
  },
  {
    label: "מה מתחבר?", deploy: "המייל, ה־CRM והנהלת החשבונות",
    morevision: "מערכות מכירות, תפעול ומשאבים", binovate: "מערכות ניהול וחשבונאות ישראליות", productive: "מערכות המידע וסביבת הפיתוח בארגון", callex: "הטלפוניה, ה־CRM ומערכת השירות",
    manual: "הצוות מעביר נתונים בין מערכות", monday: "יישומים שמחברים ל־CRM", make: "יישומים ושירותים עם ממשק חיבור",
  },
  {
    label: "דוגמה מהיום־יום", deploy: "פנייה במייל הופכת להצעת מחיר לאישור",
    morevision: "סוכן חוזר ללידים שהתקררו", binovate: "מנהל מבקש בעברית דוח מכירות", productive: "סוכן בודק קוד כחלק מעבודת הפיתוח", callex: "מתעניין קובע סיור בנכס בשיחה",
    manual: "נציג מכין ושולח הצעה", monday: "נציג רואה איזו עסקה דורשת מעקב", make: "טופס מפעיל עדכון במערכת אחרת",
  },
  {
    label: "כשנפח העבודה גדל", deploy: "הסוכן מטפל בשגרה ומעביר חריגים לאחראי",
    morevision: "סוכן שירות מנתב פניות מורכבות לנציג", binovate: "לקוחות מקבלים עדכון הזמנה אוטומטי", productive: "מרחיבים שימוש שהוכיח ערך בפיילוט", callex: "פנייה מורכבת עוברת לנציג עם תמלול",
    manual: "מחלקים עוד עבודה בצוות", monday: "מפעילים אוטומציות למעקב מכירות", make: "מריצים את התרחיש על יותר פניות",
  },
  {
    label: "מה מודדים?", deploy: "שעות צוות, עסקאות וכסף שנגבה בפועל",
    morevision: "עלות התהליך והחזר השקעה צפוי", binovate: "הכנסות מול יעד, הזמנות ותזרים", productive: "שימוש בפועל, דיוק וחיסכון בזמן", callex: "תוצאות שיחה והעברות לנציג",
    manual: "סופרים שעות ותוצאות ידנית", monday: "עסקאות וביצועי מכירות", make: "הרצות שהצליחו או נכשלו",
  },
  {
    label: "מי מטמיע?", deploy: "צוות הפיתוח הישראלי של דיפלוי",
    morevision: "MoreVision או צוות שבוחרים אחרי המיפוי", binovate: "מומחה שמקים את המערכת ומדריך את הצוות", productive: "מהנדסים שעובדים עם צוות הארגון", callex: "צוות Callex עם מנהלי המוקד",
    manual: "הצוות שלכם", monday: "הצוות שלכם או מיישם", make: "הצוות שלכם או מיישם",
  },
];

export default function ComparisonSection() {
  const [selected, setSelected] = useState<Alternative>("morevision");
  const group = alternatives.find(alt => alt.id === selected)!.group;
  const visibleAlternatives = alternatives.filter(alt => alt.group === group);

  return (
    <section id="workflow-comparison" aria-labelledby="comparison-title" className="bg-[#e7f1fb] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1320px]">
        <header data-reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="comparison-title" className="text-[34px] font-light leading-[1.13] tracking-[-1.3px] text-[#0e2a33] sm:text-[44px] lg:text-[54px]">
            איזו דרך מתאימה <strong className="font-medium">לעסק שלכם?</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-[650px] text-[18px] leading-[1.5] text-[#45606d] sm:text-[21px]">
            אצלנו מתחילים במשימה שהצוות עושה שוב ושוב. בונים לה מערכת ובודקים כמה עבודה ירדה מהצוות. כך נראות האפשרויות זו לצד זו.
          </p>
        </header>
        <div className="compare-groups" role="group" aria-label="סוג החלופות להשוואה">
          {groups.map(item => (
            <button key={item.id} type="button" aria-pressed={item.id === group} aria-controls="workflow-table"
              onClick={() => setSelected(alternatives.find(alt => alt.group === item.id)!.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="compare-controls mt-7">
          <label htmlFor="compare-with">להשוות את דיפלוי מול</label>
          <select id="compare-with" aria-controls="workflow-table" value={selected} onChange={e => setSelected(e.target.value as Alternative)}>
            {groups.map(item => <optgroup key={item.id} label={item.label}>
              {alternatives.filter(alt => alt.group === item.id).map(alt => <option key={alt.id} value={alt.id}>{alt.name}</option>)}
            </optgroup>)}
          </select>
        </div>
        <div className="workflow-table-wrap">
          <table className="workflow-table" id="workflow-table">
            <caption className="sr-only">השוואה בין דיפלוי לחלופות לפי צורכי העסק, ההטמעה והמדידה</caption>
            <thead><tr>
              <th scope="col" className="criteria-head">מה משווים?</th>
              <th scope="col" className="deploy-cell">
                <img src="/assets/brand/deploy-logo-color.svg" width={112} height={30} alt="דיפלוי" />
                <span>מערכת מותאמת עם AI</span>
              </th>
              {visibleAlternatives.map(alt => <th key={alt.id} scope="col" className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}><bdi>{alt.name}</bdi><span>{alt.kind}</span></th>)}
            </tr></thead>
            <tbody>{rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="deploy-cell"><span className="comparison-check">
                <img src="/assets/success/check.svg" alt="" width={18} height={18} /><span>{row.deploy}</span>
              </span></td>
              {visibleAlternatives.map(alt => <td key={alt.id} className={alt.id === selected ? "alt-cell chosen" : "alt-cell"}>{row[alt.id]}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[15px] text-[#49636f]">
          <span>לפי אתרי החברות</span>
          {visibleAlternatives.map(alt => "url" in alt && <a key={alt.id} href={alt.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[#8ca5b4] underline-offset-4"><bdi>{alt.name}</bdi></a>)}
        </div>
        <div data-reveal className="mt-8 text-center"><a href="#contact" className="inline-block rounded-xl bg-gradient-to-t from-[#0180f5] to-[#63a3fe] px-8 py-3.5 text-xl font-medium text-white">לתיאום שיחת מיפוי</a></div>
      </div>
    </section>
  );
}
