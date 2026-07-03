// Three rows of client logos, each an independent marquee. The logo SVGs in
// /assets/logos/<row> are self-contained 164×71 white tiles. Each row repeats
// its base set enough times that one half of the track exceeds the viewport,
// so the -50% loop never reveals a gap (see globals.css marquee rules).

type RowProps = {
  folder: string;
  count: number;
  dir: "rtl" | "ltr";
  speed: string;
};

function Row({ folder, count, dir, speed }: RowProps) {
  const base = Array.from(
    { length: count },
    (_, i) => `/assets/logos/${folder}/${i + 1}.svg`,
  );
  // 6 copies → each half of the -50% loop is 3× the base set (wide enough).
  const loop = [base, base, base, base, base, base].flat();

  return (
    <div
      dir="ltr"
      className="marquee-mask marquee-pause mx-auto max-w-[835px] overflow-hidden"
    >
      <div
        className={`flex w-max ${
          dir === "rtl" ? "animate-marquee-rtl" : "animate-marquee-ltr"
        }`}
        style={{ ["--marquee-speed" as string]: speed }}
      >
        {loop.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt=""
            className="me-5 h-[71px] w-[164px] shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

export default function LogosSection() {
  return (
    <section className="relative overflow-hidden bg-[#dcecf9] py-14 lg:py-20">
      {/* corner leaf watermarks (Figma 224:22826 top-left / 224:22828 bottom-right) */}
      <img
        src="/assets/logos/leaf-br.svg"
        alt=""
        className="pointer-events-none absolute -left-20 -top-20 hidden h-[300px] w-[300px] rotate-180 sm:block"
      />
      <img
        src="/assets/logos/leaf-br.svg"
        alt=""
        className="pointer-events-none absolute -bottom-20 -right-20 hidden h-[300px] w-[300px] sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <h2 data-reveal className="text-center text-[30px] font-light leading-snug tracking-[-1.2px] text-[#0e2a33] sm:text-[36px] lg:text-[52px]">
          חברות, מותגים וארגונים
          <br />
          <span className="font-medium">שכבר בנו איתנו מוצרים דיגיטליים</span>
        </h2>
      </div>

      <div data-reveal className="mt-14 flex flex-col gap-6">
        <Row folder="first-row" count={4} dir="rtl" speed="70s" />
        <Row folder="second-row" count={5} dir="ltr" speed="85s" />
        <Row folder="third-row" count={5} dir="rtl" speed="75s" />
      </div>

      {/* divider: gradient lines + deploy icon (Figma node 209:20635) */}
      <div className="mx-auto mt-14 max-w-[1196px] px-6">
        <img src="/assets/logos/diamond.svg" alt="" className="w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <p data-reveal className="mt-8 text-center text-[20px] tracking-[-0.54px] text-[#6e7f85] sm:text-[22px] lg:text-[26px]">
          ועוד עשרות חברות וארגונים שבחרו בנו להפוך את החזון שלהם למוצרים בסטנדרט
          הגבוה בשוק
        </p>
      </div>
    </section>
  );
}
