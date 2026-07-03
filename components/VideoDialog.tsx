"use client";

import { useEffect, useRef } from "react";

type Props = {
  title: string;
  open: boolean;
  onClose: () => void;
  videoId?: string;
  wistiaMediaId?: string;
};

export default function VideoDialog({
  videoId,
  wistiaMediaId,
  title,
  open,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const embedSrc = wistiaMediaId
    ? `https://fast.wistia.net/embed/iframe/${wistiaMediaId}?autoPlay=true&autoplay=1&playsinline=1&silentAutoPlay=allow`
    : videoId
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`
      : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="video-dialog fixed inset-0 z-[200] m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-4 backdrop:bg-[rgba(8,22,30,0.82)]"
    >
      <div className="flex h-full w-full items-center justify-center">
        <div
          className="relative w-full max-w-[960px]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור סרטון"
            className="absolute -top-12 end-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
            >
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <div className="aspect-video w-full overflow-hidden rounded-[16px] bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] sm:rounded-[20px]">
            {open && embedSrc && (
              <iframe
                src={embedSrc}
                title={title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
