// Decorative scenery that frames the page in the empty margins on wide screens.
// The vibe matches Zubair's shonen battle-manga art: a bold ember-sky gradient
// with manga speed lines, slash marks, halftone dots, and sharp flashes.
// It's purely visual: `aria-hidden` hides it from screen readers and
// `pointer-events-none` lets clicks pass straight through. It's `fixed`, so it
// runs down both sides as you scroll ("along the length"), and hidden on
// smaller screens (via `hidden xl:block`) where there's no room beside content.
export default function SideScenery() {
  return (
    <>
      {/* Left side */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 left-0 z-0 hidden w-20 overflow-hidden xl:block 2xl:w-32"
      >
        <Scene />
      </div>
      {/* Right side — the -scale-x-100 flips it so it mirrors the left */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-20 -scale-x-100 overflow-hidden xl:block 2xl:w-32"
      >
        <Scene />
      </div>
    </>
  );
}

// Manga "speed lines": thin diagonal streaks that convey motion and energy.
// Built deterministically from an index (no Math.random, which would cause a
// server/client mismatch) so both renders match.
const SPEED_LINES = Array.from({ length: 20 }, (_, i) => ({
  x: (i / 19) * 100,
  slant: 8 + (i % 5) * 4,
  width: 0.5 + (i % 3) * 0.4,
  opacity: 0.12 + (i % 4) * 0.07,
}));

// One vertical scenery strip.
function Scene() {
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-b from-slate-900 via-red-700 to-amber-500">
      {/* Halftone screentone dots (a manga texture) */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1.6px)",
          backgroundSize: "9px 9px",
        }}
      />

      {/* Speed lines + bold slash marks. preserveAspectRatio="none" stretches
          the drawing to fill the full height of the strip. */}
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 400"
        fill="none"
      >
        {SPEED_LINES.map((l, i) => (
          <line
            key={i}
            x1={l.x}
            y1={-20}
            x2={l.x - l.slant}
            y2={420}
            stroke="white"
            strokeWidth={l.width}
            strokeOpacity={l.opacity}
          />
        ))}
        {/* Dramatic slashes */}
        <line x1={-10} y1={120} x2={110} y2={92} stroke="white" strokeWidth={3} strokeOpacity={0.85} />
        <line x1={-10} y1={129} x2={110} y2={101} stroke="white" strokeWidth={1.1} strokeOpacity={0.7} />
        <line x1={-10} y1={300} x2={110} y2={272} stroke="white" strokeWidth={2.4} strokeOpacity={0.8} />
      </svg>

      {/* Sharp flashes for extra punch */}
      <Flash className="absolute left-1/2 top-10 w-8 -translate-x-1/2 text-amber-200" />
      <Flash className="absolute left-3 top-[45%] w-5 text-white/80" />
      <Flash className="absolute right-2 top-[70%] w-6 text-amber-100" />
    </div>
  );
}

// A sharp four-point flash/star.
function Flash({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0 L13.5 9 L24 12 L13.5 15 L12 24 L10.5 15 L0 12 L10.5 9 Z" />
    </svg>
  );
}
