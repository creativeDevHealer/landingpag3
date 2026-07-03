const services = [
  {
    icon: "web",
    title: "דשבורד",
    subtitle: "מנהלים מרכזי",
  },
  {
    icon: "app",
    title: "אפליקציות שטח",
    subtitle: "לצוותים",
  },
  {
    icon: "uxui",
    title: "מערכת CRM",
    subtitle: "מותאמת אישית",
  },
  {
    icon: "ai",
    title: "סוכני AI",
    subtitle: "פנימיים",
  },
  {
    icon: "mvp",
    title: "בוטים חכמים",
    subtitle: "לשירות לקוחות",
  },
  {
    icon: "spec",
    title: "אוטומציות",
    subtitle: "חוצות-ארגון",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[rgba(220,236,249,0.55)] py-14 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2
          data-reveal
          className="text-center text-[32px] font-light leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[52px]"
        >
          חלק מהפיתוחים שאנחנו
          <br />
          <span className="font-medium">יכולים ליצור עבור המיזם שלך</span>
        </h2>

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className="flex flex-col items-center justify-center gap-4 rounded-[20px] bg-white py-8 shadow-[0_12px_44px_0_rgba(25,144,255,0.06)] transition-transform hover:-translate-y-1 lg:gap-5 lg:py-10"
            >
              <img
                src={`/assets/services/${s.icon}.png`}
                alt=""
                className="h-[64px] w-auto object-contain lg:h-[88px]"
              />
              <div className="text-center leading-tight tracking-[-0.1px] text-[#0e2933]">
                <span className="block text-[22px] font-medium lg:text-[25px]">
                  {s.title}
                </span>
                <span className="mt-1 block text-[22px] font-light lg:text-[25px]">
                  {s.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-t from-[#0180f5] to-[#72aaff] px-6 py-4 text-center text-[18px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(1,128,245,0.6)] transition-transform hover:-translate-y-0.5 sm:px-10 sm:text-[20px] lg:text-[22px]"
          >
            לשיחת ייעוץ עבור המיזם שלך »
          </a>
        </div>
      </div>
    </section>
  );
}
