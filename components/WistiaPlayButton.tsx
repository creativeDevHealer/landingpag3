"use client";

import { useState } from "react";
import VideoDialog from "@/components/VideoDialog";

type Props = {
  mediaId: string;
  title: string;
  poster: React.ReactNode;
  playIcon?: React.ReactNode;
  className?: string;
  playInline?: boolean;
};

function wistiaEmbedSrc(mediaId: string) {
  return `https://fast.wistia.net/embed/iframe/${mediaId}?autoPlay=true&autoplay=1&playsinline=1&silentAutoPlay=allow`;
}

export default function WistiaPlayButton({
  mediaId,
  title,
  poster,
  playIcon,
  className = "",
  playInline = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  if (playInline && playing) {
    return (
      <div
        className={`relative aspect-[1016/567] w-full ${className}`}
      >
        <iframe
          src={wistiaEmbedSrc(mediaId)}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => (playInline ? setPlaying(true) : setOpen(true))}
        aria-label={`נגן סרטון: ${title}`}
        className={`group relative block w-full transition-transform hover:scale-[1.01] ${className}`}
      >
        {poster}
        {playIcon ?? (
          <span className="absolute inset-0 m-auto flex size-[80px] items-center justify-center transition-transform group-hover:scale-105">
            <img src="/assets/play.svg" alt="" className="h-20 w-20" />
          </span>
        )}
      </button>

      {!playInline && (
        <VideoDialog
          wistiaMediaId={mediaId}
          title={title}
          open={open}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
