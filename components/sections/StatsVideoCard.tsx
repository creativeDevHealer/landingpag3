import WistiaPlayButton from "@/components/WistiaPlayButton";

export default function StatsVideoCard() {
  return (
    <WistiaPlayButton
      mediaId="4dadzpln9s"
      title="לקוחות מספרים על העבודה עם דיפלוי"
      playInline
      className="aspect-video overflow-hidden rounded-[18px] bg-[#081c24] shadow-[0_14px_40px_-16px_rgba(0,0,0,.5)] sm:rounded-[24px]"
      poster={
        <img src="/assets/stats/clients-film-interview.jpg" loading="lazy" decoding="async" width={1280} height={720} alt="" className="block h-full w-full object-cover" />
      }
      playIcon={
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-[#08232e]/90 py-1.5 pl-3 pr-1.5 text-white sm:bottom-5 sm:right-5 sm:gap-3 sm:py-2 sm:pl-4 sm:pr-2">
          <span className="grid size-8 place-items-center rounded-full bg-white text-[#135b96] transition-transform group-hover:scale-105 sm:size-10">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4"><path d="M7 3.6v16.8c0 .8.9 1.3 1.6.9l12-8.4a1.1 1.1 0 0 0 0-1.8l-12-8.4c-.7-.4-1.6.1-1.6.9Z" /></svg>
          </span>
          <span className="text-base font-medium">צפו בסרטון</span>
          <span dir="ltr" className="border-r border-white/40 pr-2 text-sm tabular-nums">1:33</span>
        </span>
      }
    />
  );
}
