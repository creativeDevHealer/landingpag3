import WistiaPlayButton from "@/components/WistiaPlayButton";

const WISTIA_MEDIA_ID = "4dadzpln9s";

export default function StatsVideoCard() {
  return (
    <WistiaPlayButton
      mediaId={WISTIA_MEDIA_ID}
      title="סרטון תדמית deploy"
      playInline
      className="overflow-hidden rounded-[24px] shadow-[0_30px_55px_-25px_rgba(15,35,51,0.28)]"
      poster={
        <img loading="lazy" decoding="async"
          src="/assets/stats/video-card.svg"
          alt=""
          className="block w-full"
        />
      }
      playIcon={
        <img loading="lazy" decoding="async"
          src="/assets/play.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 size-[64px] -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110 lg:size-[72px]"
        />
      }
    />
  );
}
