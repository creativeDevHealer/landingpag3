type Card = {
  graphic: string;
  title: string;
  desc: string;
};

const cards: Card[] = [
  {
    graphic: "/assets/model/graphic-1.svg",
    title: "חיסכון מיידי בזמן",
    desc: "אוטומציה שמחליפה עבודה ידנית ומפנה את הצוות למה שבאמת מקדם את העסק.",
  },
  {
    graphic: "/assets/model/graphic-3.png",
    title: "יותר יעילות יותר סדר",
    desc: "כל הכלים והנתונים מסונכרנים למערכת אחת מרכזית. אין יותר מידע שהולך לאיבוד באקסלים או תהליכים שנופלים בין הכיסאות.",
  },
  {
    graphic: "/assets/model/graphic-2.png",
    title: "צמיחה בלי להוסיף כוח אדם",
    desc: "המערכת סופגת את העומס התפעולי ועושה את העבודה השחורה, כך שתוכלו לשרת יותר לקוחות ולגדול בלי לנפח את מצבת העובדים.",
  },
];

function ModelCard({ card, delay }: { card: Card; delay: number }) {
  return (
    <article
      data-reveal
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#eef2f7] bg-white shadow-[0_4px_24px_-4px_rgba(14,42,51,0.08)]"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[389/237] w-full shrink-0 bg-gradient-to-b from-[#eef5ff] to-white">
        <img
          src={card.graphic}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 bg-white px-6 pb-8 pt-4 text-center sm:px-8 sm:pb-9">
        <h3 className="min-h-[2.5em] text-[22px] font-medium leading-tight tracking-[-0.6px] text-[#0e2a33] sm:text-[24px] lg:text-[26px]">
          {card.title}
        </h3>
        <p className="text-[17px] leading-[1.55] text-[#6e7f85] sm:text-[18px] lg:text-[19px]">
          {card.desc}
        </p>
      </div>
    </article>
  );
}

export default function ModelSection() {
  return (
    <section className="bg-white pb-14 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* heading */}
        <div
          data-reveal
          className="mx-auto flex max-w-[760px] flex-col items-center gap-2 text-center"
        >
          <span className="rounded-[12px] bg-[#c3e3ff] px-6 py-2.5 text-[32px] font-medium leading-none tracking-[-1.2px] text-[#0e2a33] sm:rounded-[14px] sm:px-8 sm:py-3 sm:text-[38px] lg:rounded-[16px] lg:px-10 lg:py-3.5 lg:text-[52px]">
            המודל של Deploy
          </span>
          <h2 className="text-[30px] font-light leading-tight tracking-[-1.2px] text-[#0e2a33] sm:text-[34px] lg:text-[50px]">
            מקסימום איכות, במינימום זמן ועלויות.
          </h2>
        </div>

        {/* cards — three equal columns */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
          {cards.map((card, i) => (
            <ModelCard key={card.title} card={card} delay={i * 80} />
          ))}
        </div>

        {/* CTA */}
        <div data-reveal className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-10 py-4 text-[20px] font-medium text-white shadow-[0_10px_30px_-8px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 lg:text-[22px]"
          >
            לשיחת מיפוי פערים לעסק שלך »
          </a>
        </div>
      </div>
    </section>
  );
}
