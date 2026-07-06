import Nav from "@/components/Nav";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 55%, #0b242d 0%, #06171d 90%)",
      }}
    >
      <Nav />

      {/* corner glows */}
      <div className="pointer-events-none absolute -right-40 -top-48 h-[867px] w-[867px] opacity-70">
        <img src="/assets/hero/glow.svg" alt="" className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute -left-40 top-[582px] h-[867px] w-[867px] opacity-70">
        <img src="/assets/hero/glow.svg" alt="" className="h-full w-full" />
      </div>

      {/* rotated diamond outlines — nested so inner stays concentric at every size */}
      <div className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 -rotate-45 sm:top-[56%]">
        <div className="relative size-[min(130vw,906px)]">
          <img
            src="/assets/hero/diamond-outer.svg"
            alt=""
            className="absolute inset-0 h-full w-full opacity-60"
          />
          <img
            src="/assets/hero/diamond-inner.svg"
            alt=""
            className="absolute left-1/2 top-1/2 h-[83.89%] w-[83.89%] -translate-x-1/2 -translate-y-1/2 opacity-60"
          />
        </div>
      </div>

      {/* perspective grid */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[460px] overflow-hidden opacity-50">
        <img
          src="/assets/hero/grid.svg"
          alt=""
          className="absolute left-1/2 top-0 w-[2510px] max-w-none -translate-x-1/2"
        />
      </div>

      {/* small floating glyphs — % horizontal positions from Figma (1440px);
          vertical % keeps placement consistent across mobile and desktop */}
      <img
        src="/assets/hero/code-icon.svg"
        alt=""
        className="pointer-events-none absolute left-[6%] top-[18%] h-[40px] w-[62px] opacity-90 sm:left-[12%] sm:top-[19%] sm:h-[48px] sm:w-[74px] lg:left-[19.7%] lg:top-[140px] lg:h-[56px] lg:w-[86px]"
      />
      <img
        src="/assets/hero/diamond-icon.svg"
        alt=""
        className="pointer-events-none absolute right-[6%] top-[58%] h-[24px] w-[24px] opacity-90 sm:right-[12%] sm:top-[60%] sm:h-[28px] sm:w-[28px] lg:right-[19%] lg:top-[458px] lg:h-[33px] lg:w-[33px]"
      />

      {/* content */}
      <div className="relative z-20 mx-auto flex min-h-[560px] max-w-[820px] flex-col items-center justify-center px-6 pb-32 pt-40 text-center sm:min-h-[640px] sm:px-8 sm:pb-44 sm:pt-48 lg:min-h-[734px] lg:justify-start lg:px-6 lg:pb-56 lg:pt-56">
        <span className="mb-5 rounded-full border border-[#72aaff]/45 px-6 py-2.5 text-[16px] tracking-[-0.2px] text-white sm:mb-7 sm:px-8 sm:py-3 sm:text-[18px] lg:px-10 lg:py-3.5 lg:text-[20px]">
          לעסקים, חברות וארגונים שרוצים לעבוד חכם יותר
        </span>

        <h1 className="flex w-full flex-col items-center gap-1.5 text-[clamp(24px,7.8vw,38px)] font-light leading-tight tracking-[-1px] text-white sm:text-[48px] sm:tracking-[-1px] lg:text-[62px] lg:tracking-[-1.68px]">
          <span className="px-1">מייעלים את העסק שלך בעזרת</span>
          <span className="rounded-[10px] bg-[#e2f2ff] px-3 pb-1.5 pt-0.5 font-medium text-[#0e2a33] sm:px-4">
            מערכות, AI ואוטומציות עסקיות
          </span>
        </h1>

        <p className="mt-7 max-w-[520px] text-[18px] font-light leading-7 tracking-[-0.54px] text-white/75 sm:text-[20px] lg:max-w-[580px] lg:text-[22px] lg:leading-8">
          מ-מחקר פערים ועד פיתוח: אנחנו יוצרים עבורך
          <br />
          תשתית טכנולוגית שמחברת את כל הכלים בארגון
          <br />
          וחוסכת 40% מהזמן התפעולי.
        </p>

        <a
          href="#contact"
          className="mt-9 rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-10 py-4 text-[20px] font-medium text-white shadow-[0_10px_30px_-8px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 lg:text-[22px]"
        >
          לשיחת מיפוי פערים לעסק שלך »
        </a>
      </div>
    </section>
  );
}
