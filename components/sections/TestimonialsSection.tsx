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
          <img loading="lazy" decoding="async"
            data-reveal
            src="/assets/testimonials/seal.png"
            alt=""
            className="h-[150px] w-[150px] object-contain sm:h-[200px] sm:w-[200px] lg:h-[260px] lg:w-[260px]"
          />

        </div>

        {/* "clients tell" badge */}
        <div data-reveal className="mt-8 flex justify-center lg:mt-12">
          <h2 className="rounded-[12px] bg-[#c3e3ff] px-6 pb-2 pt-1.5 text-center text-[32px] font-light tracking-[-0.2px] text-[#0e2933] sm:px-8 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3 lg:text-[56px]">
            הלקוחות שלנו <span className="font-medium">מספרים</span>
          </h2>
        </div>

        <TestimonialsCarousel testimonials={testimonials} />

        <div data-reveal className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-6 py-4 text-center text-[18px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 sm:px-10 sm:text-[20px] lg:text-[22px]"
          >
            לתיאום שיחת מיפוי
          </a>
        </div>
      </div>
    </section>
  );
}
