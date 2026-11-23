const services = [
  {
    icon: "web",
    title: "מכירות ו־CRM",
    subtitle: "רואים איזו הצעה פתוחה ומה הצעד הבא מול הלקוח.",
  },
  {
    icon: "app",
    title: "תפעול וקליטת לקוחות",
    subtitle: "כשהסכם נחתם, הצוות מקבל את פרטי העסקה ויכול להתחיל לעבוד.",
  },
  {
    icon: "uxui",
    title: "הנהלה ורווחיות",
    subtitle: "משווים הכנסות לעלות הביצוע ורואים אילו פרויקטים רווחיים.",
  },
  {
    icon: "ai",
    title: "כספים וגבייה",
    subtitle: "מחברים חשבוניות לתקבולים ורואים אילו תשלומים מתעכבים.",
  },
  {
    icon: "mvp",
    title: "שירות לקוחות",
    subtitle: "הנציג רואה מה הובטח ללקוח וממשיך מהמקום שבו נעצר הטיפול.",
  },
  {
    icon: "spec",
    title: "רכש ומלאי",
    subtitle: "המערכת בודקת חוסרים בהזמנה ומכינה בקשת רכש לאישור.",
  },
];

export default function ServicesSection() {
  return (
    <section id="business-systems" className="relative overflow-hidden bg-[rgba(220,236,249,0.55)] py-14 lg:py-24">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2
          data-reveal
          className="text-center text-[32px] font-light leading-tight tracking-[-0.6px] text-[#0e2933] lg:text-[52px]"
        >
          מה תרצו לקדם
          <br />
          <span className="font-medium">במחלקה שלכם?</span>
        </h2>

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className="flex flex-col items-center gap-4 rounded-[20px] bg-white px-4 py-7 shadow-[0_12px_44px_0_rgba(25,144,255,0.06)] transition-transform hover:-translate-y-1 sm:px-6 lg:gap-5 lg:py-10"
            >
              <img loading="lazy" decoding="async"
                src={`/assets/services/${s.icon}.png`}
                alt=""
                className="h-[64px] w-auto object-contain lg:h-[88px]"
              />
              <div className="text-center leading-tight tracking-[-0.1px] text-[#0e2933]">
                <span className="block text-[22px] font-medium lg:text-[25px]">
                  {s.title}
                </span>
                <span className="mx-auto mt-2 block max-w-[25ch] text-[16px] font-light leading-snug sm:text-[18px] lg:text-[19px]">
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
            לתיאום שיחת מיפוי
          </a>
        </div>
      </div>
    </section>
  );
}
