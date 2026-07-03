export default function DreamCtaSection() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:py-20">
      {/* blue gradient card (Figma 196:6095) */}
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#67a3ff] to-[#0f78ef] lg:h-[502px]">
        {/* perspective grid floor */}
        <img
          src="/assets/cta-grid.svg"
          alt=""
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-10"
        />

        {/* text — left side in RTL */}
        <div data-reveal className="relative z-10 max-w-[470px] px-6 pt-8 text-right text-white sm:px-8 sm:pt-10 lg:absolute lg:left-[64px] lg:top-1/2 lg:max-w-[440px] lg:-translate-y-1/2 lg:px-0 lg:pt-0">
          <h2 className="text-[32px] font-medium leading-tight tracking-[-1px] lg:text-[42px]">
            טכנולוגיה שלא משרתת את
            <br />
            הארגון היא רק הוצאה. אנחנו
            <br />
            הופכים אותה לנכס.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.9] tracking-[-0.3px] text-white/85 lg:text-[18px]">
            ב-Deploy אנחנו מפתחים כלים פנים-ארגוניים
            <br />
            שנועדו לחיות בתוך השגרה: לנהל מידע, לקצר
            <br />
            פעולות, לחבר בין אנשים ומחלקות, ולחסוך זמן
            <br />
            ומשאבים איפה שהארגון באמת מרגיש את הכאב.
          </p>
        </div>

        {/* founder — right side in RTL, anchored to the bottom of the card */}
        <div data-reveal style={{ transitionDelay: "120ms" }} className="relative z-10 mt-8 flex justify-center px-4 pb-6 sm:px-6 lg:absolute lg:bottom-0 lg:right-[70px] lg:mt-0 lg:px-0 lg:pb-0">
          <img
            src="/assets/founder.png"
            alt="אדיר כהן"
            className="block w-[330px] max-w-full select-none lg:w-[540px]"
          />
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-[18px] font-medium tracking-[-0.3px] text-[#0e2a33] shadow-[0_10px_28px_rgba(0,0,0,0.18)] lg:text-[20px]">
            אדיר כהן. מנכ&quot;ל ומייסד
          </span>
        </div>
      </div>
    </section>
  );
}
