const rows = [
  {
    label: "על מה משלמים?",
    deploy: "לא חסכנו לכם זמן או כסף? לא שילמתם.",
    today: "שעות הצוות והמנויים הקיימים.",
    agency: "האם התשלום תלוי במסירה או בחיסכון בפועל?",
  },
  {
    label: "איך מתחילים?",
    deploy: "בוחרים משימה אחת ומודדים כמה זמן וכסף היא עולה היום.",
    today: "כל עובד מכיר את החלק שלו בתהליך.",
    agency: "האם מודדים את המצב הקיים לפני הפיתוח?",
  },
  {
    label: "מה מקבלים?",
    deploy: "סוכני AI בכלי העבודה שלכם ופיתוח מותאם למשימות של הצוות.",
    today: "עובדים בכלים שכבר יש בעסק.",
    agency: "אילו מסכים, פעולות וחיבורים כלולים בהצעה?",
  },
  {
    label: "מכירות",
    deploy: "פנייה הופכת לטיוטת הצעה ולמשימת מעקב ב־CRM.",
    today: "נציג מכין הצעה וזוכר לחזור ללקוח.",
    agency: "האם הטיפול כולל גם מעקב אחרי ההצעה?",
  },
  {
    label: "שירות ותפעול",
    deploy: "הסוכן בודק סטטוס הזמנה. חריגה עוברת לאחראי עם כל הפרטים.",
    today: "נציג בודק עם התפעול וחוזר ללקוח.",
    agency: "איך פנייה עוברת בין המערכת לנציג?",
  },
  {
    label: "כספים וגבייה",
    deploy: "המערכת מתאימה תקבולים לחשבוניות ומכינה תזכורות לאישור.",
    today: "הצוות משווה תנועות ומעדכן מי שילם.",
    agency: "האם יש חיבור לתוכנת החשבוניות שלכם?",
  },
  {
    label: "איך בודקים תוצאה?",
    deploy: "משווים שעות עבודה, זמני טיפול או גבייה לפני ואחרי ההטמעה.",
    today: "אוספים נתונים מהמערכות ומשווים ידנית.",
    agency: "מי מודד את התוצאה אחרי העלייה לאוויר?",
  },
];

export default function ComparisonSection() {
  return (
    <section id="workflow-comparison" aria-labelledby="comparison-title" className="bg-[#e7f1fb] px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <header data-reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="comparison-title" className="text-[34px] font-light leading-[1.13] tracking-[-1.3px] text-[#0e2a33] sm:text-[44px] lg:text-[54px]">
            מה משתנה כשעובדים <strong className="font-medium">עם דיפלוי?</strong>
          </h2>
        </header>
        <div className="workflow-table-wrap">
          <table className="workflow-table" id="workflow-table">
            <caption className="sr-only">השוואה בין דיפלוי, המצב הקיים בעסק והצעה מסוכנות אחרת</caption>
            <thead><tr>
              <th scope="col" className="criteria-head">מה משווים?</th>
              <th scope="col" className="deploy-cell">
                <img src="/assets/brand/deploy-logo-color.svg" width={112} height={30} alt="דיפלוי" />
                <span>הטמעת AI ופיתוח מותאם</span>
              </th>
              <th scope="col">המצב הקיים<span>עבודה במערכות שלכם</span></th>
              <th scope="col">סוכנות אחרת<span>מה לבדוק בהצעה</span></th>
            </tr></thead>
            <tbody>{rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="deploy-cell">
                <span className="comparison-check">
                  <img src="/assets/success/check.svg" alt="" width={18} height={18} />
                  <span>{row.deploy}</span>
                </span>
              </td>
              <td>{row.today}</td>
              <td>{row.agency}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <div data-reveal className="mt-8 text-center"><a href="#contact" className="inline-block rounded-xl bg-gradient-to-t from-[#0180f5] to-[#63a3fe] px-8 py-3.5 text-xl font-medium text-white">לתיאום שיחת מיפוי</a></div>
      </div>
    </section>
  );
}
