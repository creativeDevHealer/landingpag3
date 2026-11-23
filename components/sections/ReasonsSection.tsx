const measures = [
  { title: "מכירות", description: "משווים כמה פניות הפכו לעסקאות ומה היה מחזור המכירות בתקופות עם היקף לידים דומה." },
  { title: "שירות", description: "בודקים כמה פניות נפתרו בפעם הראשונה, כמה זמן לקוח חיכה למענה וכמה פניות דרשו טיפול נוסף של נציג." },
  { title: "תפעול", description: "משווים כמה לקוחות אותו צוות שירת בשבוע, כמה שעות הושקעו וכמה הזמנות חזרו לתיקון." },
  { title: "גבייה", description: "בודקים כמה זמן הושקע בהתאמות ובתזכורות, ומה שולם בפועל מתוך החובות שהגיע מועד הפירעון שלהם." },
];

export default function ReasonsSection() {
  return (
    <section id="improvement" aria-labelledby="improvement-title" className="improvement-section">
      <div className="improvement-layout">
        <header className="improvement-method" data-reveal>
          <h2 id="improvement-title">איך יודעים <strong>מה השתפר?</strong></h2>
          <p>בוחרים משימה שחוזרת על עצמה. מודדים שבוע עבודה רגיל, ואחרי ההטמעה משווים שבוע עם היקף פניות דומה.</p>
        </header>
        <div>
          <dl className="improvement-measures">
            {measures.map(measure => <div key={measure.title} data-reveal>
              <dt>{measure.title}</dt>
              <dd>{measure.description}</dd>
            </div>)}
          </dl>
          <p className="staffing-note"><strong>לפני החלטה על גיוס או צמצום תקן,</strong> בודקים כמה שעות התפנו גם בימי עומס ומה עדיין מחייב איש צוות.</p>
        </div>
      </div>
    </section>
  );
}
