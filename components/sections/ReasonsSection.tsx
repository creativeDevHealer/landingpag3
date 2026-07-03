import CountUp from "@/components/CountUp";

const items = [
  "חיסכון קריטי בשעות עבודה שחורה של הצוות",
  "הפסקת התלות באקסלים, ניירת וניהול ידני",
  "מניעת טעויות אנוש ששורפות כסף ולקוחות",
  "ריכוז כל הנתונים, הכלים והמחלקות במסך אחד",
  "אוטומציה שמייעלת את השירות והתפעול השוטף",
  "תשתית טכנולוגית עצמאית שגדלה יחד עם העסק/הארגון",
  "ייעול תהליכי שיווק ומכירה",
];

const stats = [
  { value: "2x", label: "יעילות תפעולית" },
  { value: "30%", label: "פחות זמן מבוזבז" },
  { value: "2x", label: "חיסכון בהוצאות" },
];

export default function ReasonsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#72aaff] to-[#0180f5] py-14 lg:py-20">
      {/* decorative watermarks */}
      <img
        src="/assets/success/leaf1.svg"
        alt=""
        className="pointer-events-none absolute -right-24 top-1/3 hidden w-[420px] opacity-10 [filter:brightness(0)_invert(1)] sm:block"
      />
      <img
        src="/assets/success/leaf2.svg"
        alt=""
        className="pointer-events-none absolute -left-24 -top-10 hidden w-[360px] opacity-10 [filter:brightness(0)_invert(1)] sm:block"
      />

      <div className="relative mx-auto max-w-[720px] px-4 sm:px-6 lg:max-w-[860px]">
        <h2
          data-reveal
          className="text-center text-[30px] font-light leading-snug tracking-[-0.6px] text-white sm:text-[34px] lg:text-[52px]"
        >
          הסיבות שמערכת פנים-ארגונית
          <br />
          <span className="font-medium">מחזירה את ההשקעה מהר</span>
        </h2>

        <ul className="mx-auto mt-10 flex max-w-[620px] flex-col gap-3.5 lg:mt-12">
          {items.map((t, i) => (
            <li
              key={t}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className="flex items-center justify-start gap-3 rounded-[15px] bg-white/[0.88] px-4 py-4 text-right backdrop-blur-md sm:px-5"
            >
              <img
                src="/assets/success/check.svg"
                alt=""
                className="size-8 shrink-0"
              />
              <span className="text-[18px] tracking-[-0.1px] text-[#0e2933] sm:text-[20px] lg:text-[23px]">
                {t}
              </span>
            </li>
          ))}
        </ul>

        {/* stats */}
        <div className="mt-10 flex items-center justify-center gap-3 sm:gap-5 lg:mt-12 lg:gap-8">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-3 sm:gap-5 lg:gap-8">
              {i > 0 && <span className="h-[70px] w-px bg-white/30 sm:h-[90px]" />}
              <div
                data-reveal
                style={{ transitionDelay: `${i * 120}ms` }}
                className="flex flex-col items-center gap-1"
              >
                <div className="relative flex h-[66px] w-[80px] items-center justify-center sm:h-[82px] sm:w-[100px]">
                  <img
                    src="/assets/reasons/badge.svg"
                    alt=""
                    className="absolute inset-0 h-full w-full"
                  />
                  <span className="relative bg-gradient-to-br from-white to-[#c9c9c9] bg-clip-text text-[36px] font-medium tracking-[-1.4px] text-transparent sm:text-[44px] lg:text-[54px]">
                    <CountUp value={s.value} />
                  </span>
                </div>
                <span className="text-[19px] font-light tracking-[-0.6px] text-white sm:text-[23px] lg:text-[26px]">
                  {s.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
