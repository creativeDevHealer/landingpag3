"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "@/components/icons";
import TestimonialCard, { type Testimonial } from "@/components/TestimonialCard";

const CARD_STEP = 280; // 260px card + 20px margin
const SCROLL_SPEED = 0.55; // px per frame — ~45s per full loop of 4 cards
const MANUAL_PAUSE_MS = 3000;
const ARROW_SCROLL_MS = 500;
const DRAG_THRESHOLD = 8;

type Props = {
  testimonials: Testimonial[];
};

type DragState = {
  active: boolean;
  pointerId: number | null;
  startX: number;
  startOffset: number;
  moved: boolean;
};

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export default function TestimonialsCarousel({ testimonials }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const hoveringRef = useRef(false);
  const animatingRef = useRef(false);
  const draggingRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);
  const manualAnimRef = useRef(0);
  const dragStateRef = useRef<DragState>({
    active: false,
    pointerId: null,
    startX: 0,
    startOffset: 0,
    moved: false,
  });
  const loop = [...testimonials, ...testimonials];

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const x = Math.round(offsetRef.current);
    track.style.transform = `translate3d(-${x}px, 0, 0)`;
  }, []);

  const getLoopWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return track.scrollWidth / 2;
  }, []);

  const normalizeOffset = useCallback(() => {
    const loopWidth = getLoopWidth();
    if (!loopWidth) return;

    while (offsetRef.current >= loopWidth) {
      offsetRef.current -= loopWidth;
    }
    while (offsetRef.current < 0) {
      offsetRef.current += loopWidth;
    }
  }, [getLoopWidth]);

  const pauseAuto = useCallback((temporary = false) => {
    pausedRef.current = true;
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
    }
    if (temporary) {
      pauseTimerRef.current = window.setTimeout(() => {
        if (!hoveringRef.current && !animatingRef.current && !draggingRef.current) {
          pausedRef.current = false;
        }
      }, MANUAL_PAUSE_MS);
    }
  }, []);

  const suppressClickAfterDrag = useCallback(() => {
    const viewport = viewportRef.current;
    const preventClick = (event: MouseEvent) => {
      if (viewport?.contains(event.target as Node)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    document.addEventListener("click", preventClick, { capture: true, once: true });
  }, []);

  const endDrag = useCallback(
    (pointerId: number) => {
      const viewport = viewportRef.current;
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== pointerId) return;

      if (viewport?.hasPointerCapture(pointerId)) {
        viewport.releasePointerCapture(pointerId);
      }
      viewport?.classList.remove("is-dragging");

      if (drag.moved) {
        normalizeOffset();
        applyTransform();
        suppressClickAfterDrag();
      }

      dragStateRef.current = {
        active: false,
        pointerId: null,
        startX: 0,
        startOffset: 0,
        moved: false,
      };
      draggingRef.current = false;
      pauseAuto(true);
    },
    [applyTransform, normalizeOffset, pauseAuto, suppressClickAfterDrag],
  );

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      const loopWidth = getLoopWidth();
      if (!track || !loopWidth) return;

      if (manualAnimRef.current) {
        window.cancelAnimationFrame(manualAnimRef.current);
      }

      animatingRef.current = true;
      pauseAuto(true);

      let start = offsetRef.current;
      let end = start + direction * CARD_STEP;

      if (end < 0) {
        offsetRef.current = start + loopWidth;
        start = offsetRef.current;
        end = start - CARD_STEP;
        applyTransform();
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / ARROW_SCROLL_MS, 1);
        offsetRef.current = start + (end - start) * easeOutCubic(progress);
        applyTransform();

        if (progress < 1) {
          manualAnimRef.current = window.requestAnimationFrame(step);
          return;
        }

        offsetRef.current = end;
        normalizeOffset();
        applyTransform();
        animatingRef.current = false;
      };

      manualAnimRef.current = window.requestAnimationFrame(step);
    },
    [applyTransform, getLoopWidth, normalizeOffset, pauseAuto],
  );

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;

      if (manualAnimRef.current) {
        window.cancelAnimationFrame(manualAnimRef.current);
        manualAnimRef.current = 0;
      }

      animatingRef.current = false;
      pauseAuto(true);

      // Don't capture the pointer yet — let clicks on video buttons fire normally.
      dragStateRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startOffset: offsetRef.current,
        moved: false,
      };
    },
    [pauseAuto],
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== event.pointerId) return;

      const delta = drag.startX - event.clientX;

      if (!drag.moved) {
        if (Math.abs(delta) <= DRAG_THRESHOLD) return;

        dragStateRef.current.moved = true;
        draggingRef.current = true;
        viewportRef.current?.classList.add("is-dragging");
        viewportRef.current?.setPointerCapture(event.pointerId);
      }

      offsetRef.current = drag.startOffset + delta;
      normalizeOffset();
      applyTransform();
    },
    [applyTransform, normalizeOffset],
  );

  const onPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      endDrag(event.pointerId);
    },
    [endDrag],
  );

  const onPointerCancel = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      endDrag(event.pointerId);
    },
    [endDrag],
  );

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      if (!pausedRef.current && !animatingRef.current && !draggingRef.current) {
        const loopWidth = getLoopWidth();
        if (loopWidth) {
          offsetRef.current += SCROLL_SPEED;
          if (offsetRef.current >= loopWidth) {
            offsetRef.current -= loopWidth;
          }
          applyTransform();
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      if (manualAnimRef.current) {
        window.cancelAnimationFrame(manualAnimRef.current);
      }
      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, [applyTransform, getLoopWidth]);

  return (
    <div
      className="relative mt-8 lg:mt-12 md:px-16"
      onMouseEnter={() => {
        hoveringRef.current = true;
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
        if (!animatingRef.current && !draggingRef.current) {
          pausedRef.current = false;
        }
      }}
    >
      <button
        type="button"
        aria-label="גלול עדויות אחורה"
        onClick={() => scrollByCard(-1)}
        className="absolute left-0 top-[130px] z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-xl bg-[#eeeee9] text-[#0b242d] transition-opacity hover:bg-[#e4e4df] md:flex"
      >
        <ArrowRight className="size-6" />
      </button>

      <button
        type="button"
        aria-label="גלול עדויות קדימה"
        onClick={() => scrollByCard(1)}
        className="absolute right-0 top-[130px] z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-xl bg-[#eeeee9] text-[#0b242d] transition-opacity hover:bg-[#e4e4df] md:flex"
      >
        <ArrowLeft className="size-6" />
      </button>

      <div
        ref={viewportRef}
        dir="ltr"
        className="overflow-hidden select-none [&.is-dragging]:cursor-grabbing cursor-grab"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <div
          ref={trackRef}
          className="testimonial-track flex w-max"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {loop.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} t={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
