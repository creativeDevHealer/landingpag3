type Coverage = "included" | "byOffer" | "absent";

const rows: { label: string; today: Coverage; agency: Coverage }[] = [
  { label: "התחייבות לחיסכון בזמן או בכסף", today: "absent", agency: "byOffer" },
  { label: "עבודה בכלים הקיימים", today: "included", agency: "byOffer" },
  { label: "פיתוח בהתאמה אישית", today: "absent", agency: "included" },
  { label: "שילוב AI לפי הצורך", today: "absent", agency: "byOffer" },
  { label: "חיבור בין מחלקות", today: "absent", agency: "byOffer" },
  { label: "הדרכת הצוות בהטמעה", today: "absent", agency: "byOffer" },
  { label: "הגדרת יעד עסקי עם המחלקה", today: "byOffer", agency: "byOffer" },
  { label: "השוואת תוצאות לפני ואחרי", today: "byOffer", agency: "byOffer" },
];

const marks = {
  included: { label: "כלול", symbol: "✓" },
  byOffer: { label: "תלוי בהיקף", symbol: "◐" },
  absent: { label: "לא כלול", symbol: "–" },
} as const;

function Mark({ value }: { value: Coverage }) {
  return (
    <span className={`comparison-mark ${value}`}>
      <span aria-hidden="true">{marks[value].symbol}</span>
      <span className="sr-only">{marks[value].label}</span>
    </span>
  );
}

export default function ComparisonSection() {
  return (
    <section id="workflow-comparison" aria-labelledby="comparison-title" className="bg-[#e7f1fb] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1000px]">
        <header data-reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="comparison-title" className="text-[34px] font-light leading-[1.13] tracking-[-1.3px] text-[#0e2a33] sm:text-[44px] lg:text-[54px]">
            מה משתנה כשעובדים <strong className="font-medium">עם דיפלוי?</strong>
          </h2>
          <p className="comparison-promise">מגדירים את היעד יחד ובוחרים איך למדוד את השינוי.</p>
        </header>
        <div className="workflow-table-wrap">
          <table className="workflow-table" id="workflow-table">
            <caption className="sr-only">דיפלוי לעומת עבודה ידנית והצעת פיתוח מסוכנות אחרת</caption>
            <thead><tr>
              <th scope="col" className="criteria-head">מה משווים?</th>
              <th scope="col" className="deploy-cell">
                <img src="/assets/brand/deploy-logo-color.svg" width={112} height={30} alt="דיפלוי" />
              </th>
              <th scope="col">המצב הקיים<span>עבודה ידנית</span></th>
              <th scope="col">סוכנות אחרת<span>פיתוח מותאם</span></th>
            </tr></thead>
            <tbody>{rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="deploy-cell"><Mark value="included" /></td>
              <td><Mark value={row.today} /></td>
              <td><Mark value={row.agency} /></td>
            </tr>)}</tbody>
          </table>
        </div>
        <ul aria-label="מקרא" className="comparison-legend">
          {(["included", "byOffer", "absent"] as const).map(value => <li key={value}>
            <span aria-hidden="true"><Mark value={value} /></span>
            {marks[value].label}
          </li>)}
        </ul>
        <div data-reveal className="mt-8 text-center"><a href="#contact" className="inline-block rounded-xl bg-gradient-to-t from-[#0180f5] to-[#63a3fe] px-8 py-3.5 text-xl font-medium text-white">לתיאום שיחת מיפוי</a></div>
      </div>
    </section>
  );
}
