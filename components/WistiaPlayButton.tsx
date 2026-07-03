"use client";

import { useState } from "react";
import VideoDialog from "@/components/VideoDialog";

type Props = {
  mediaId: string;
  title: string;
  poster: React.ReactNode;
  playIcon?: React.ReactNode;
  className?: string;
};

export default function WistiaPlayButton({
  mediaId,
  title,
  poster,
  playIcon,
  className = "",
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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

      <VideoDialog
        wistiaMediaId={mediaId}
        title={title}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
