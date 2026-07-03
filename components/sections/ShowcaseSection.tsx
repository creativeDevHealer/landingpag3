function HandleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 text-[#5a6b78]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 7l-5 5 5 5" />
    </svg>
  );
}

function BeforeAfter() {
  return (
    <div dir="ltr" className="relative flex w-full items-center gap-2 lg:gap-3">
      {/* after — polished redesign (left, full SVG) */}
      <img
        src="/assets/showcase/after.svg"
        alt="אחרי — מוצר מעוצב ב-Deploy"
        draggable={false}
        width={594}
        height={496}
        className="min-w-0 flex-1"
      />

      {/* before — generic template (right, full SVG) */}
      <img
        src="/assets/showcase/before.svg"
        alt="לפני — מוצר שנראה כמו תבנית AI"
        draggable={false}
        width={594}
        height={496}
        className="min-w-0 flex-1"
      />

      {/* handle — overlaps the seam between the two panels */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[18px] bg-[#e9e8e2] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
        <HandleIcon />
      </div>
    </div>
  );
}

export default function ShowcaseSection() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mx-auto flex max-w-[620px] flex-col items-center gap-4 text-center">
          <div data-reveal className="flex flex-col items-center gap-2">
            <h2 className="text-[30px] font-light leading-tight tracking-[-1.2px] text-[#0e2a33] sm:text-[38px] lg:text-[52px]">
              רואים שהמוצר שלך פותח ב-AI.
            </h2>
            <span className="rounded-[12px] bg-[#c3e3ff] px-6 py-2.5 text-[30px] font-medium leading-tight tracking-[-1.2px] text-[#0e2a33] sm:px-8 sm:py-3 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3.5 lg:text-[52px]">
              וזו בדיוק הבעיה.
            </span>
          </div>
          <p
            data-reveal
            className="max-w-[520px] text-[20px] leading-[1.45] tracking-[-0.54px] text-[#6e7f85] lg:text-[22px]"
          >
            כדי לבלוט, המוצר שלך חייב מיתוג ייחודי.{" "}
            <span className="font-medium text-[#0e2a33]">
              ממשק שנראה כמו תבנית גנרית
            </span>{" "}
            הוא סיבה מספיקה למשתמש לעבור לפלטפורמה הבאה.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[1180px] lg:mt-12">
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}
