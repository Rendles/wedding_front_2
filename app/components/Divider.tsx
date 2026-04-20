import { Reveal } from "./Reveal";

type Variant = "sprig" | "diamond" | "leaves" | "flourish";

export function Divider({ variant = "diamond" }: { variant?: Variant }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex w-full items-center justify-center px-6 py-2"
    >
      <Reveal delay={0.05}>
        <div className="text-gold/70">{render(variant)}</div>
      </Reveal>
    </div>
  );
}

function render(variant: Variant) {
  switch (variant) {
    case "sprig":
      return <Sprig />;
    case "diamond":
      return <DiamondLine />;
    case "leaves":
      return <LeafEnds />;
    case "flourish":
      return <Flourish />;
  }
}

function Sprig() {
  return (
    <svg
      viewBox="0 0 220 36"
      width="220"
      height="36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 18 Q70 12 110 18 T210 18" />
      {/* leaves above stem */}
      <path d="M48 18 Q44 10 58 8 Q56 16 48 18Z" />
      <path d="M88 18 Q84 10 98 8 Q96 16 88 18Z" />
      <path d="M128 18 Q124 10 138 8 Q136 16 128 18Z" />
      {/* leaves below stem */}
      <path d="M68 18 Q72 26 58 28 Q60 20 68 18Z" />
      <path d="M108 18 Q112 26 98 28 Q100 20 108 18Z" />
      <path d="M148 18 Q152 26 138 28 Q140 20 148 18Z" />
      {/* end buds */}
      <circle cx="10" cy="18" r="1.5" fill="currentColor" />
      <circle cx="210" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}

function DiamondLine() {
  return (
    <svg
      viewBox="0 0 240 12"
      width="240"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <line x1="10" y1="6" x2="100" y2="6" />
      <path d="M120 2 L128 6 L120 10 L112 6 Z" stroke="currentColor" />
      <circle cx="120" cy="6" r="1" fill="currentColor" stroke="none" />
      <line x1="140" y1="6" x2="230" y2="6" />
    </svg>
  );
}

function LeafEnds() {
  return (
    <svg
      viewBox="0 0 240 20"
      width="240"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10 Q14 4 28 10 Q14 16 4 10Z" />
      <line x1="30" y1="10" x2="90" y2="10" />
      <circle cx="100" cy="10" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="120" cy="10" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="140" cy="10" r="1.5" fill="currentColor" stroke="none" />
      <line x1="150" y1="10" x2="210" y2="10" />
      <path d="M236 10 Q226 4 212 10 Q226 16 236 10Z" />
    </svg>
  );
}

function Flourish() {
  return (
    <svg
      viewBox="0 0 200 28"
      width="200"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M4 14 C 30 14, 40 2, 70 14 S 110 26, 130 14 S 170 2, 196 14" />
      <circle cx="100" cy="14" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
