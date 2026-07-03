import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import { type Testimonial } from "@/components/TestimonialCard";

const testimonials: Testimonial[] = [
  {
    img: "/assets/testimonials/t1.jpg",
    name: "מאיר פלא מייסד וויביז",
    videoId: "ujwZWZ09RuA",
  },
  {
    img: "/assets/testimonials/t2.jpg",
    name: "רון לנדסמן מייסד רשת לנדסמן",
    videoId: "2vcDifqFyh4",
  },
  {
    img: "/assets/testimonials/t3.jpg",
    name: 'רז פרג מאינדיגו נדל"ן',
    videoId: "H4Wnk3x_C78",
  },
  {
    img: "/assets/testimonials/t4.jpg",
    name: 'עמיר קרן | מנכ"ל רשת לנדסמן',
    videoId: "c7_dbSPafFc",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white pb-14 pt-12 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* intro */}
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-2 text-center">
          <img
            data-reveal
            src="/assets/testimonials/seal.png"
            alt=""
            className="h-[150px] w-[150px] object-contain sm:h-[200px] sm:w-[200px] lg:h-[260px] lg:w-[260px]"
          />
          <h2
            data-reveal
            className="text-[34px] font-light leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[56px]"
          >
            ב-deploy תקבל את התמורה
            <br />
            <span className="font-medium">הטובה ביותר לכסף שלך</span>
          </h2>
          <p
            data-reveal
            className="mt-2 text-[20px] leading-7 tracking-[-0.1px] text-[rgba(14,41,51,0.84)] lg:text-[22px]"
          >
            בעזרת מודל הפיתוח ושיטת העבודה שלנו, אנחנו בטוחים שתקבל את התמורה
            הטובה ביותר אל מול התקציב שלך – יותר מכל בית תוכנה אחר בשוק. כל זה,
            מבלי לגרוע מאיכות התוצר אלא להיפך, אצלנו מפתחים תוצרים בסטנדרט
            בינלאומי.
          </p>
        </div>

        {/* "clients tell" badge */}
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <span className="rounded-[12px] bg-[#c3e3ff] px-6 pb-2 pt-1.5 text-center text-[32px] font-light tracking-[-0.2px] text-[#0e2933] sm:px-8 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3 lg:text-[56px]">
            הלקוחות שלנו <span className="font-medium">מספרים</span>
          </span>
        </div>

        <TestimonialsCarousel testimonials={testimonials} />

        <div data-reveal className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-6 py-4 text-center text-[18px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 sm:px-10 sm:text-[20px] lg:text-[22px]"
          >
            לשיחת ייעוץ עבור המיזם שלך »
          </a>
        </div>
      </div>
    </section>
  );
}
