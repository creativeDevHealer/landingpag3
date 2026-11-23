const measures = [
  { title: "מכירות", description: "מתוך ההצעות ששלחתם, כמה נסגרו ומה היה מחזור המכירות בתקופה?" },
  { title: "רווחיות", description: "כמה נשאר מכל הזמנה או פרויקט אחרי עלויות הביצוע? כך אפשר לזהות גם עבודה שנמכרת היטב והרווח עליה נמוך." },
  { title: "שירות", description: "בודקים כמה פניות נפתרו כבר בשיחה הראשונה וכמה לקוחות נאלצו לפנות שוב." },
  { title: "תפעול", description: "משווים כמה הזמנות אותו צוות השלים בזמן וכמה חזרו לתיקון." },
  { title: "תזרים", description: "בודקים כמה ימים עברו מהחשבונית עד התשלום וכמה כסף נכנס בפועל מתוך הסכום שהיה אמור להיכנס." },
];

export default function ReasonsSection() {
  return (
    <section id="improvement" aria-labelledby="improvement-title" className="improvement-section">
      <div className="improvement-layout">
        <header className="improvement-method" data-reveal>
          <h2 id="improvement-title">איך יודעים <strong>מה השתפר?</strong></h2>
          <p>בוחרים מדד אחד שחשוב למחלקה. מתעדים את נקודת הפתיחה ומשווים לתקופה דומה אחרי ההטמעה.</p>
        </header>
        <div>
          <dl className="improvement-measures">
            {measures.map(measure => <div key={measure.title} data-reveal>
              <dt>{measure.title}</dt>
              <dd>{measure.description}</dd>
            </div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
