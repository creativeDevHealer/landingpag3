import YouTubePlayButton from "@/components/YouTubePlayButton";

const YOUTUBE_ID = "ujwZWZ09RuA";

export default function FounderStorySection() {
  return (
    <section className="bg-white py-14 lg:py-24">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-center lg:gap-20">
        {/* text — right side in RTL */}
        <div data-reveal className="w-full max-w-[470px] text-right">
          <h2 className="text-[30px] font-light leading-tight tracking-[-1px] text-[#0e2a33] sm:text-[34px] lg:text-[42px]">
            איך הזמנה ב־Webiz
            <br />
            <span className="font-medium">פותחת את דלת המשרד?</span>
          </h2>
          <p className="mt-5 text-[18px] leading-[1.9] tracking-[-0.3px] text-[#6e7f85] lg:text-[20px]">
            הלקוח בוחר משרד ושעות ומשלם באפליקציה. ההזמנה מחוברת לבקרת הכניסה במתחם, והצוות רואה את ההזמנות בלוח ניהול אחד.
          </p>
          <a href="https://dply.co.il/projects/webiz/" className="mt-4 inline-block text-lg text-[#0862a5] underline underline-offset-4">לסיפור של Webiz בתיק העבודות</a>
        </div>

        {/* video — left side in RTL */}
        <div
          data-reveal
          style={{ transitionDelay: "120ms" }}
          className="relative w-full max-w-[598px] lg:w-auto lg:shrink-0"
        >
          <YouTubePlayButton
            videoId={YOUTUBE_ID}
            title="מאיר פלא, מייסד Webiz, מספר על העבודה עם דיפלוי"
            className="overflow-hidden rounded-[20px] shadow-[0_20px_50px_-20px_rgba(15,35,51,0.25)] lg:w-[598px]"
            poster={
              <img loading="lazy" decoding="async"
                src="/assets/1.svg"
                alt=""
                className="block w-full rounded-[20px] lg:w-[598px]"
              />
            }
          />
        </div>
      </div>
    </section>
  );
}
