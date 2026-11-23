import CountUp from "@/components/CountUp";
import StatsVideoCard from "@/components/sections/StatsVideoCard";

export default function StatsSection() {
  return (
    <section id="clients-film" aria-labelledby="clients-film-title" className="bg-white px-4 pb-14 sm:pb-20">
      <div className="relative mx-auto max-w-[1354px] overflow-hidden rounded-[28px] bg-[#0b242d] px-5 py-8 text-white sm:px-10 sm:py-12 lg:px-16 lg:py-16">
        <img src="/assets/success/leaf1.svg" alt="" loading="lazy" className="pointer-events-none absolute -bottom-32 -right-32 w-[460px] opacity-10" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-7 lg:grid-cols-[.85fr_1.6fr] lg:gap-14">
          <div data-reveal>
            <h2 id="clients-film-title" className="text-[34px] font-light leading-[1.12] tracking-[-1.3px] sm:text-[46px] lg:text-[54px]">
              איך זה לעבוד<br /><strong className="font-medium text-[#c3e3ff]">עם דיפלוי?</strong>
            </h2>
            <p className="mt-4 max-w-[34ch] text-[18px] leading-[1.5] text-[#d6e4e7] sm:text-[21px]">הלקוחות שלנו מספרים על העבודה המשותפת, במילים שלהם.</p>
            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/20 pt-5 sm:gap-5 lg:mt-8">
              {[["200+", "פרויקטים שביצענו"], ["18", "אנשי צוות בדיפלוי"], ["5", "שנות ניסיון בפיתוח"]].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse gap-1">
                  <dt className="text-[15px] text-[#e0eaf0] sm:text-[17px]">{label}</dt>
                  <dd dir="ltr" className="text-right text-[33px] font-medium leading-none text-[#a5d6ff] sm:text-[40px]"><CountUp value={value} /></dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal className="min-w-0"><StatsVideoCard /></div>
        </div>
      </div>
    </section>
  );
}
