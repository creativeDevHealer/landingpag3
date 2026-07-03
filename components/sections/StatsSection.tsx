import CountUp from "@/components/CountUp";
import StatsVideoCard from "@/components/sections/StatsVideoCard";

// Order/sides match the design: 120/52 on the right, 13M/80 on the left.
const rightStats = [
  { value: "+120", label: "מוצרים טכנולוגיים שהושקו לשוק." },
  { value: "+52", label: "מומחי מוצר,\nפיתוח ו-UX." },
];
const leftStats = [
  { value: "+13M", label: "גיוסי הון והכנסות למיזמים שפיתחנו." },
  { value: "80+", label: "יזמים ולקוחות אנטרפרייז פעילים." },
];

function StatCard({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  return (
    <div
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className="flex h-[174px] w-full flex-col items-center justify-center gap-1 rounded-[21px] bg-white px-8 text-center shadow-[0_0_5px_rgba(183,183,183,0.25)]"
    >
      <p
        dir="ltr"
        className="bg-gradient-to-t from-[#0180f5] to-[#72aaff] bg-clip-text text-[44px] font-medium tracking-[-1.4px] text-transparent lg:text-[48px]"
      >
        <CountUp value={value} />
      </p>
      {/* constrained width so every label wraps to exactly two lines */}
      <p className="mx-auto max-w-[150px] whitespace-pre-line text-[19px] font-medium leading-snug text-[#0e2341]">
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <h2
          data-reveal
          className="mx-auto max-w-[600px] text-center text-[30px] font-light leading-tight tracking-[-1.4px] text-[#0e2a33] sm:text-[36px] lg:text-[52px]"
        >
          מי שכבר עבר איתנו את הדרך,{" "}
          <span className="font-medium">מספר אותה טוב יותר מאיתנו.</span>
        </h2>

        <div className="mt-14 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-0">
          {/* right stats (first in RTL) — sit behind the video card */}
          <div className="relative z-0 flex w-full max-w-[290px] flex-col gap-4">
            {rightStats.map((s, i) => (
              <StatCard key={s.value} {...s} delay={i * 120} />
            ))}
          </div>

          <div data-reveal className="relative z-20 w-full max-w-[780px] lg:-mx-10">
            <StatsVideoCard />
          </div>

          {/* left stats — sit behind the video card */}
          <div className="relative z-0 flex w-full max-w-[290px] flex-col gap-4">
            {leftStats.map((s, i) => (
              <StatCard key={s.value} {...s} delay={i * 120} />
            ))}
          </div>
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="rounded-[17px] bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-10 py-4 text-[20px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 lg:text-[22px]"
          >
            לשיחת ייעוץ עבור המיזם שלך »
          </a>
        </div>
      </div>
    </section>
  );
}
