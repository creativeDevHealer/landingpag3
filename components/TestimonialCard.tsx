"use client";

import Image from "next/image";
import YouTubePlayButton from "@/components/YouTubePlayButton";

export type Testimonial = {
  img: string;
  name: string;
  videoId?: string;
};

const CARD_WIDTH = 260;

function PlayButton() {
  return (
    <img src="/assets/play1.svg" alt="" aria-hidden className="size-[70px]" />
  );
}

function PosterImage({ src, name }: { src: string; name: string }) {
  return (
    <Image
      src={src}
      alt={name}
      width={1408}
      height={1408}
      sizes={`${CARD_WIDTH}px`}
      quality={95}
      draggable={false}
      className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
    />
  );
}

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="me-5 w-[260px] shrink-0" dir="rtl">
      {t.videoId ? (
        <YouTubePlayButton
          videoId={t.videoId}
          title={t.name}
          className="aspect-square overflow-hidden rounded-[20px]"
          poster={<PosterImage src={t.img} name={t.name} />}
          playIcon={
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <PlayButton />
            </span>
          }
        />
      ) : (
        <button
          type="button"
          aria-label={`נגן עדות של ${t.name}`}
          className="group relative block aspect-square w-full overflow-hidden rounded-[20px]"
        >
          <PosterImage src={t.img} name={t.name} />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayButton />
          </span>
        </button>
      )}
      <p className="mt-3 text-center text-[19px] font-medium tracking-[-0.1px] text-[#0e2933] lg:text-[21px]">
        {t.name}
      </p>
    </div>
  );
}
