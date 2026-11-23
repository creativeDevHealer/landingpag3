import Hero from "@/components/sections/Hero";
import LogosSection from "@/components/sections/LogosSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import "./business.css";

const examples = [
  { id: "sales", area: "מכירות", question: "מי חזר לליד שהגיע אתמול?", pain: "הפנייה בוואטסאפ, ההערות במחברת וההצעה במייל.", solution: "מרכזים את השיחה, ההצעה והפעולה הבאה בכרטיס לקוח אחד.", flow: ["פנייה חדשה", "אחראי לטיפול", "תזכורת מעקב"] },
  { id: "operations", area: "מלאי ותפעול", question: "יש את הפריט הזה במלאי?", pain: "הקופה מראה שנמכר פריט. באקסל הוא עדיין על המדף.", solution: "מחברים את הקופה למלאי. המכירה מעדכנת את הכמות ומתריעה כשהפריט עומד להיגמר.", flow: ["מכירה בקופה", "עדכון מלאי", "התראת חוסר"] },
  { id: "finance", area: "כספים וגבייה", question: "על איזו חשבונית צריך להתקשר?", pain: "לפני כל שיחת גבייה מישהו משווה בין החשבוניות לתשלומים.", solution: "מתאימים תשלומים לחשבוניות ומרכזים את היתרות הפתוחות ברשימת גבייה.", flow: ["חשבונית", "התאמת תשלום", "יתרה לטיפול"] },
];

const questions = [
  ["צריך להחליף את המערכות שלנו?", "מתחילים בבדיקה של מה שכבר יש לכם. לפעמים מספיק לשנות הגדרה במערכת הקיימת. אם חסר חיבור או כלי ייעודי, נסביר מה הוא יפתור."],
  ["איך תדעו אם השינוי עוזר?", "בוחרים מדד שמתאים לתהליך, למשל מספר ההקלדות להזמנה או זמן התגובה לליד. משווים את אותה הפעולה לפני השינוי ואחריו."],
  ["מי יוכל לראות את הנתונים ומי יתחזק את המערכת?", "באפיון מגדירים מי צריך לצפות בנתונים ומי רשאי לשנות אותם. לפני תחילת הפיתוח מסכמים בכתב את הבעלות, האחריות ואפשרויות התחזוקה."],
];

export default function Home() {
  return (
    <>
      <a className="skip-business" href="#examples">דילוג לתוכן</a>
      <Hero />
      <main>
        <LogosSection />
        <section id="examples" className="business-examples business-wrap">
          <span className="section-kicker">מכירות, תפעול וכספים</span>
          <h2>איפה העבודה נתקעת אצלכם?</h2>
          <div className="examples-grid">
            {examples.map(item => <article key={item.id} className={`process-card process-${item.id}`}>
              <p className="card-area">{item.area}</p><h3>{item.question}</h3>
              <p>{item.pain}</p><p className="card-solution">{item.solution}</p>
              <ol aria-label="דוגמה לשלבי התהליך">{item.flow.map(s => <li key={s}>{s}</li>)}</ol>
            </article>)}
          </div>
        </section>
        <TestimonialsSection />
        <section className="business-faq business-wrap">
          <h2>לפני שמתחילים</h2>
          <div>{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
