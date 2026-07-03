import { Fragment } from "react";

const TOOLS = [
  { name: "Base 44", src: "/assets/dev-tools/base44.svg", height: 35 },
  { name: "Lovable", src: "/assets/dev-tools/lovable.svg", height: 24 },
  { name: "Replit", src: "/assets/dev-tools/replit.svg", height: 30 },
  { name: "bolt.new", src: "/assets/dev-tools/bolt-new.svg", height: 33 },
  { name: "Codex", src: "/assets/dev-tools/codex.svg", height: 41 },
  { name: "Claude", src: "/assets/dev-tools/claude.svg", height: 30 },
  { name: "Cursor", src: "/assets/dev-tools/cursor.svg", height: 32 },
] as const;

export default function DevToolsSection() {
  return (
    <section className="relative z-10 bg-white px-6 pb-4 pt-16 lg:pb-5 lg:pt-24">
      <div className="mx-auto max-w-[960px] text-center">
        <h2
          data-reveal
          className="text-[26px] font-light leading-snug tracking-[-0.8px] text-[#0e2a33] sm:text-[30px] lg:text-[34px]"
        >
          פיתחתם עם אחד מהכלים האלו?
        </h2>
        <p
          data-reveal
          style={{ transitionDelay: "80ms" }}
          className="mt-3 inline-block rounded-[10px] bg-[#e2f2ff] px-4 py-1.5 text-[26px] font-medium leading-snug tracking-[-0.8px] text-[#0e2a33] sm:text-[30px] lg:text-[34px]"
        >
          זה בדיוק הדוח בשבילכם
        </p>

        <div
          data-reveal
          style={{ transitionDelay: "160ms" }}
          className="mt-10 lg:mt-12"
        >
          {/* Full-bleed scroll on mobile — justify-center on a scroll parent breaks swipe */}
          <div className="-mx-6 lg:mx-auto lg:max-w-[1120px]">
            <div
              dir="ltr"
              className="overflow-x-auto overscroll-x-contain no-scrollbar [-webkit-overflow-scrolling:touch] lg:overflow-visible"
            >
              <div className="flex w-max items-center px-6 [--logo-scale:0.78] sm:[--logo-scale:0.88] lg:mx-auto lg:w-full lg:justify-center lg:px-0 lg:[--logo-scale:1]">
                {TOOLS.map((tool, i) => (
                  <Fragment key={tool.name}>
                    {i > 0 && (
                      <span
                        aria-hidden
                        className="mx-3 h-[calc(30px*var(--logo-scale))] w-px shrink-0 bg-[#e8edf2] sm:mx-5 lg:mx-8"
                      />
                    )}
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="w-auto shrink-0"
                      style={{
                        height: `calc(${tool.height}px * var(--logo-scale))`,
                      }}
                    />
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
