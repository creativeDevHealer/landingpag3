import ComparisonScroll from "@/components/ComparisonScroll";

const criteria = [
  "מתי זה מתאים",
  "איך מעדכנים",
  "מה רואים ביחד"
];

const manual = [
  "תהליך קטן ומשתנה",
  "מזינים בכל קובץ",
  "מה שרשום בגיליון"
];

const generic = [
  "יש כלי שמתאים לעבודה",
  "לפי אפשרויות הכלי",
  "דוחות שהכלי מציע"
];

const deploy = [
  "המשימה עוברת בין כלים",
  "הסוכן קורא ומעדכן",
  "מה בוצע ומה דורש אישור"
];

// Plain (white-panel) column: header + bottom-aligned rows with full-width separators.
function PlainColumn({ header, values }: { header: string; values: string[] }) {
  return (
    <div className="flex min-w-[150px] flex-1 flex-col">
      <div className="flex h-[80px] items-center justify-center px-4 text-center text-[21px] font-medium tracking-[-0.6px] text-[#0e2a33] lg:px-6 lg:text-[25px]">
        {header}
      </div>
      {values.map((v, i) => (
        <div
          key={i}
          className="flex h-[61px] items-end justify-center border-t border-[rgba(223,226,239,0.32)] px-4 pb-[14px] text-center text-[18px] tracking-[-0.5px] text-[#0e2a33] lg:px-6 lg:text-[20px]"
        >
          {v}
        </div>
      ))}
    </div>
  );
}

export default function ComparisonSection() {
  return (
    <section className="relative overflow-hidden bg-[#e7f1fb] py-14 lg:py-24">
      {/* decorative question marks (Figma 195:1270 left / 195:1268 right) */}
      <img loading="lazy" decoding="async"
        src="/assets/question2.svg"
        alt=""
        className="pointer-events-none absolute left-[19%] top-[78px] hidden w-[46px] rotate-[8deg] opacity-[0.18] sm:block"
      />
      <img loading="lazy" decoding="async"
        src="/assets/question1.svg"
        alt=""
        className="pointer-events-none absolute right-[14%] top-[118px] hidden w-[58px] -rotate-[10deg] opacity-[0.18] sm:block"
      />

      <div className="mx-auto max-w-[1320px] px-6">
        {/* heading */}
        <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center gap-3 text-center">
          <h2 data-reveal className="text-[30px] font-light leading-tight tracking-[-1.44px] text-[#0e2a33] sm:text-[34px] lg:text-[52px]">
            מוצר מדף, עבודה ידנית או
            <br />
            <span className="font-medium">מערכת עם סוכן AI?</span>
          </h2>
          <p data-reveal className="text-[20px] leading-7 tracking-[-0.54px] text-[#6e7f85] lg:text-[22px]">
            כשמשימה דורשת לקרוא בקשה, לבדוק נתונים ולפעול בכמה מערכות, אפשר להטמיע סוכן שיעשה את הרצף הזה.
          </p>
        </div>

        {/* table — DOM order right→left in RTL: criteria, deploy, (generic + manual).
            The py contains the elevated cards so they don't trigger a scrollbar. */}
        <ComparisonScroll>
          <div className="mx-auto flex min-w-[940px] max-w-[1200px] items-start justify-center">
            {/* criteria — dark navy card (RIGHT). Pushed down (mt) so its rows
                align with the data rows, without the tall empty header spacer. */}
            <div className="relative z-20 mt-[60px] flex min-w-[230px] flex-col self-start rounded-r-[24px] bg-gradient-to-b from-[#1a3c4b] to-[#01212e] px-6 py-5">
              {criteria.map((c, i) => (
                <div
                  key={i}
                  className="flex h-[61px] items-end justify-start  pb-[14px] text-right text-[18px] font-medium tracking-[-0.6px] text-[#f8fbff] lg:text-[21px]"
                >
                  {c}
                </div>
              ))}
            </div>

            {/* deploy — elevated white card with blue border (overlaps neighbours) */}
            <div className="relative z-30 -my-11 flex min-w-[290px] flex-col rounded-[26px] border-[5px] border-[rgba(1,128,245,0.12)] bg-gradient-to-b from-white to-[#eef5ff] px-6 py-11 shadow-[0_30px_80px_rgba(14,42,51,0.10)]">
              <div className="flex h-[80px] items-center justify-center">
                <img loading="lazy" decoding="async"
                  src="/assets/brand/deploy-logo-color.svg"
                  alt="deploy"
                  className="h-8 w-[150px] object-contain"
                />
              </div>
              {deploy.map((v, i) => (
                <div
                  key={i}
                  className="flex h-[61px] items-end justify-center border-t border-[rgba(223,226,239,0.32)] pb-[14px] text-center text-[18px] font-medium tracking-[-0.5px] text-[#0e2a33] lg:text-[20px]"
                >
                  {v}
                </div>
              ))}
            </div>

            {/* generic + manual on a white rounded panel (LEFT) */}
            <div className="flex flex-1 rounded-l-[24px] bg-white px-4">
              <PlainColumn header="מערכת מדף" values={generic} />
              <PlainColumn header="אקסל וטבלאות" values={manual} />
            </div>
          </div>
        </ComparisonScroll>

        {/* footer */}
        <div className="mx-auto mt-10 flex max-w-[620px] flex-col items-center gap-5 text-center">

          <a
            href="#contact"
            data-reveal
            className="rounded-lg bg-gradient-to-b from-[#63a3fe] to-[#1687f7] px-8 py-3.5 text-[20px] font-medium text-white transition-transform hover:-translate-y-0.5 lg:text-[22px]"
          >
            לתיאום שיחת מיפוי
          </a>
        </div>
      </div>
    </section>
  );
}
