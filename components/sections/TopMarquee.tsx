// Marquee strip (Figma node 196:6492) — a 240px-tall band that straddles the
// hero's bottom edge: its vertical center sits exactly on the hero/white seam,
// so the top half overlaps the dark hero and the bottom half the white page.
//
// We offset with `relative` + a negative `top` (NOT a negative top margin):
// the first child's negative margin would collapse into the white wrapper and
// drag the whole white background up, stranding the strip on white. `top` shifts
// the strip visually into the hero without moving the wrapper's background; the
// matching negative bottom margin reclaims the gap it would otherwise leave.
//
// Images are full-bleed (no edge-fade mask) to match the design. Scroll is a
// slow continuous linear loop, paused on hover.
const imgs = ["t544", "t543", "t530", "t531", "t533", "t534", "t532", "t535"];

export default function TopMarquee() {
  const loop = [...imgs, ...imgs];
  return (
    <div
      dir="ltr"
      className="marquee-pause relative z-20 -top-[100px] -mb-[100px] overflow-hidden lg:-top-[120px] lg:-mb-[120px]"
    >
      <div
        className="flex w-max animate-marquee-rtl"
        style={{ direction: "ltr", ["--marquee-speed" as string]: "25s" }}
      >
        {loop.map((name, i) => (
          <img
            key={`${name}-${i}`}
            src={`/assets/topmarquee/${name}.png`}
            alt="דוגמת מוצר"
            className="me-6 h-[200px] w-[300px] shrink-0 rounded-[10px] object-cover shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] lg:h-[240px] lg:w-[360px]"
          />
        ))}
      </div>
    </div>
  );
}
