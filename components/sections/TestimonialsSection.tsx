import YouTubePlayButton from "@/components/YouTubePlayButton";
import Image from "next/image";

const testimonials = [
  { name: "מאיר פלא", company: "מייסד Webiz", image: "t1", video: "ujwZWZ09RuA" },
  { name: "רון לנדסמן", company: "מייסד רשת לנדסמן", image: "t2", video: "2vcDifqFyh4" },
  { name: "רז פרג", company: "אינדיגו נדל״ן", image: "t3", video: "H4Wnk3x_C78" },
];

export default function TestimonialsSection() {
  return (
    <section id="clients" className="business-clients">
      <div className="business-wrap">
        <div className="case-heading">
          <div><span className="section-kicker">מתוך תיק העבודות</span><h2>ב־Webiz, הזמנה ששולמה<br />פותחת את דלת המשרד.</h2></div>
          <div><p>במתחמי העבודה של Webiz, לקוח בוחר משרד ושעות ומשלם באפליקציה. המערכת שבנינו מחברת את ההזמנה לבקרת הכניסה, והצוות רואה את ההזמנות בלוח ניהול אחד.</p>
          <a className="business-inline" href="https://dply.co.il/projects/webiz/" target="_blank" rel="noopener noreferrer">לסיפור הפרויקט <span aria-hidden="true">↗</span></a></div>
        </div>
        <h3 className="voices-heading">לקוחות מספרים על העבודה איתנו</h3>
        <div className="client-films">
          {testimonials.map(t => (
            <YouTubePlayButton key={t.video} videoId={t.video} title={`${t.name}, ${t.company}`} className="client-film" playIcon={<span className="film-play" aria-hidden="true">▶</span>} poster={<>
              <Image src={`/assets/testimonials/${t.image}.jpg`} width={78} height={78} sizes="64px" alt="" />
              <span className="film-name"><strong>{t.name}</strong><span>{t.company}</span></span>
            </>} />
          ))}
        </div>
      </div>
    </section>
  );
}
