import WistiaPlayButton from "@/components/WistiaPlayButton";

export default function StatsVideoCard() {
  return (
    <WistiaPlayButton
      mediaId="4dadzpln9s"
      title="לקוחות מספרים על העבודה עם דיפלוי"
      playInline
      className="aspect-video overflow-hidden rounded-[18px] bg-[#081c24] shadow-[0_14px_40px_-16px_rgba(0,0,0,.5)] sm:rounded-[24px]"
      poster={
        <>
          <img src="/assets/stats/clients-film-interview.jpg" loading="lazy" decoding="async" width={1280} height={720} alt="" className="block h-full w-full object-cover" />
          <span dir="ltr" className="absolute bottom-3 right-3 rounded bg-black/70 px-1.5 py-0.5 text-sm tabular-nums text-white">1:33</span>
        </>
      }
    />
  );
}
