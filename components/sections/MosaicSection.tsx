const row1 = ["m542", "m540", "m536", "m541", "m537", "m538", "m539"];
const row2 = ["m544", "m543", "m530", "m533", "m531", "m532", "m534", "m535"];

function Row({ imgs, dir }: { imgs: string[]; dir: "rtl" | "ltr" }) {
  const loop = [...imgs, ...imgs];
  return (
    <div dir="ltr" className="marquee-mask marquee-pause overflow-hidden">
      <div
        className={`flex w-max ${dir === "rtl" ? "animate-marquee-rtl" : "animate-marquee-ltr"}`}
        style={{
          direction: "ltr",
          ["--marquee-speed" as string]: dir === "rtl" ? "120s" : "140s",
        }}
      >
        {loop.map((name, i) => (
          <img loading="lazy" decoding="async"
            key={`${name}-${i}`}
            src={`/assets/mosaic/${name}.png`}
            alt="פרויקט"
            className="me-6 h-[200px] w-[300px] shrink-0 rounded-lg object-cover lg:h-[279px] lg:w-[419px]"
          />
        ))}
      </div>
    </div>
  );
}

export default function MosaicSection() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        {/* dark navy rounded card */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#0b242d] py-10 sm:py-12 lg:rounded-[32px] lg:py-16">
          {/* decorative leaf (bottom-right corner) */}
          <img loading="lazy" decoding="async"
            src="/assets/success/leaf1.svg"
            alt=""
            className="pointer-events-none absolute -bottom-16 right-0 hidden w-[420px] opacity-[0.06] sm:block"
          />

          <div className="relative mb-10 flex justify-center px-4 sm:px-6 lg:mb-12">
            <span data-reveal className="whitespace-nowrap rounded-[12px] bg-[#c3e3ff] px-5 py-2.5 text-center text-[clamp(18px,6.5vw,32px)] font-medium leading-none tracking-[-1px] text-[#0e2a33] sm:px-8 sm:py-3 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3.5 lg:text-[52px]">
              חלק מהפיתוחים האחרונים שלנו
            </span>
          </div>

          <div data-reveal className="relative flex flex-col gap-6">
            <Row imgs={row1} dir="rtl" />
            <Row imgs={row2} dir="ltr" />
          </div>
        </div>
      </div>
    </section>
  );
}
