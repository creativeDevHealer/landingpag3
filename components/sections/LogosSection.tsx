const clientLogos = [
  { asset: "second-row/3", name: "Samsung" },
  { asset: "second-row/1", name: "סופר־פארם" },
  { asset: "first-row/4", name: "Webiz" },
  { asset: "third-row/2", name: "עיריית תל אביב–יפו" },
  { asset: "second-row/2", name: "The Jerusalem Post" },
  { asset: "second-row/5", name: "Schwarzkopf Professional" },
  { asset: "third-row/3", name: "Landsman" },
  { asset: "first-row/3", name: "תנועת אור" },
  { asset: "third-row/1", name: "דניאל דמארי" },
  { asset: "first-row/1", name: "ESHUV" },
  { asset: "third-row/4", name: "SmartSend" },
  { asset: "second-row/4", name: "Dipy" },
  { asset: "first-row/2", name: "Uni" },
  { asset: "third-row/5", name: "AHNA" },
];

export default function LogosSection() {
  return (
    <section aria-labelledby="client-logos-title" className="relative z-20 -top-[68px] -mb-[68px] lg:-top-[84px] lg:-mb-[84px]">
      <h2 id="client-logos-title" className="mb-3 text-center text-base text-white/85 lg:mb-4 lg:text-lg">בין הלקוחות שלנו</h2>
      <div dir="ltr" className="marquee-pause overflow-hidden pb-4">
        <div className="flex w-max animate-marquee-rtl [--marquee-speed:65s]">
          {[false, true].map(duplicate => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className="flex min-w-[100vw] shrink-0 items-center justify-around">
              {clientLogos.map(logo => (
                <li key={logo.asset} className="me-3 flex h-[68px] w-[145px] shrink-0 items-center justify-center rounded-xl border border-[#e2eaf1] bg-white px-2 shadow-[0_5px_13px_-7px_rgba(15,40,63,.28)] sm:me-5 sm:h-[86px] sm:w-[188px]">
                  <img src={`/assets/logos/${logo.asset}.svg`} alt={duplicate ? "" : logo.name} width={164} height={71} decoding="async" className="h-full w-full object-contain" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
