import YouTubePlayButton from "@/components/YouTubePlayButton";

const YOUTUBE_ID = "ujwZWZ09RuA";

export default function FounderStorySection() {
  return (
    <section className="bg-white py-14 lg:py-24">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-center lg:gap-20">
        {/* text — right side in RTL */}
        <div data-reveal className="w-full max-w-[470px] text-right">
          <h2 className="text-[30px] font-light leading-tight tracking-[-1px] text-[#0e2a33] sm:text-[34px] lg:text-[42px]">
            איך הובלנו את מייסד webiz
            <br />
            <span className="font-medium">להגשים את חזון המיזם שלו</span>
          </h2>
          <p className="mt-5 text-[18px] leading-[1.9] tracking-[-0.3px] text-[#6e7f85] lg:text-[20px]">
            <span className="font-medium text-[#0e2a33]">
              מאיר פלא – פנה אלינו עם מטרה אחת ברורה:
            </span>{" "}
            לקבל את תוצר הפרימיום הגבוה ביותר לתקציב נתון, מבלי להתפשר על האיכות.
            במקום לשרוף חודשים ארוכים, יישמנו את מודל הפיתוח שלנו. התוצאה העסקית
            והמוצרית נמצאת בסרטון שלפניך.
          </p>
        </div>

        {/* video — left side in RTL */}
        <div
          data-reveal
          style={{ transitionDelay: "120ms" }}
          className="relative w-full max-w-[598px] lg:w-auto lg:shrink-0"
        >
          <YouTubePlayButton
            videoId={YOUTUBE_ID}
            title="איך הובלנו את מייסד webiz"
            className="overflow-hidden rounded-[20px] shadow-[0_20px_50px_-20px_rgba(15,35,51,0.25)] lg:w-[598px]"
            poster={
              <img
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
