"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Phase = "appearing" | "idle" | "breaking" | "gone";
type BreakStep = "none" | "pressed" | "cracking" | "flying";

const STORAGE_KEY = "invite_seal_opened";

// Zigzag crack: 6 points from top to bottom of seal, slight x variance.
// Kept in one place so the clip polygons and the crack path stay in sync.
const CRACK_PATH = "M-3 -95 L 1 -60 L -5 -20 L 4 15 L -4 55 L 2 95";
const CLIP_LEFT_POINTS = "-100,-100 -3,-100 1,-60 -5,-20 4,15 -4,55 2,100 -100,100";
const CLIP_RIGHT_POINTS = "-3,-100 100,-100 100,100 2,100 -4,55 4,15 -5,-20 1,-60";

function halfVariants(side: "left" | "right", speed: number): Variants {
  const sign = side === "left" ? -1 : 1;
  return {
    stable: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
    pressed: {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 0.96,
      opacity: 1,
      transition: { duration: 0.12 * speed, ease: [0.4, 0, 1, 1] },
    },
    cracking: { x: 0, y: 0, rotate: 0, scale: 0.96, opacity: 1 },
    flying: {
      x: 140 * sign,
      y: 40,
      rotate: 22 * sign,
      scale: 0.96,
      opacity: 0,
      transition: {
        x: { duration: 0.92 * speed, ease: [0.34, 0.1, 0.5, 1] },
        y: { duration: 0.92 * speed, ease: [0.34, 0.1, 0.5, 1] },
        rotate: { duration: 0.92 * speed, ease: [0.34, 0.1, 0.5, 1] },
        opacity: {
          duration: 0.4 * speed,
          delay: 0.52 * speed,
          ease: [0.4, 0, 1, 1],
        },
      },
    },
  };
}

function SealBody({
  groomInitial,
  brideInitial,
}: {
  groomInitial: string;
  brideInitial: string;
}) {
  return (
    <g>
      {/* Wax body with irregular edge */}
      <g filter="url(#seal-edge)">
        <circle r="95" fill="url(#seal-wax)" />
      </g>
      {/* Upper-left highlight for volume */}
      <circle r="95" fill="url(#seal-highlight)" />
      {/* Olive branches — drawn before monogram so text sits on top */}
      <OliveBranch side="left" />
      <OliveBranch side="right" />
      {/* Inner gold ring at ~15% from edge (r=95 → r=80) */}
      <circle
        r="80"
        fill="none"
        stroke="#C9B87C"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Monogram */}
      <text
        x="0"
        y="17"
        textAnchor="middle"
        fontFamily="var(--font-playfair), serif"
        fontWeight="700"
        fontSize="54"
        fill="#C9B87C"
        style={{ letterSpacing: "-0.01em" }}
      >
        {groomInitial}
        <tspan
          dx="8"
          fontStyle="italic"
          fontSize="44"
          fillOpacity="0.8"
        >
          &amp;
        </tspan>
        <tspan dx="8">{brideInitial}</tspan>
      </text>
    </g>
  );
}

function OliveBranch({ side }: { side: "left" | "right" }) {
  const transform = side === "right" ? "scale(-1 1)" : undefined;
  return (
    <g
      transform={transform}
      stroke="#C9B87C"
      strokeOpacity="0.85"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="#C9B87C"
      fillOpacity="0.3"
    >
      {/* Stem curves from lower-inside up and outward */}
      <path d="M-24 30 Q-50 14 -58 -10 Q-62 -30 -50 -42" fill="none" strokeWidth="1.1" />
      {/* Leaves along the stem */}
      <ellipse cx="-34" cy="24" rx="5" ry="2.2" transform="rotate(35 -34 24)" />
      <ellipse cx="-46" cy="10" rx="5.5" ry="2.4" transform="rotate(10 -46 10)" />
      <ellipse cx="-56" cy="-8" rx="6" ry="2.6" transform="rotate(-20 -56 -8)" />
      <ellipse cx="-58" cy="-26" rx="5.5" ry="2.4" transform="rotate(-55 -58 -26)" />
      <ellipse cx="-48" cy="-40" rx="4.5" ry="2" transform="rotate(-85 -48 -40)" />
    </g>
  );
}

export function SealIntro({
  groomInitial,
  brideInitial,
}: {
  groomInitial: string;
  brideInitial: string;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<Phase>("appearing");
  const [breakStep, setBreakStep] = useState<BreakStep>("none");
  const overlayRef = useRef<HTMLDivElement>(null);
  const triggeredRef = useRef(false);

  // Mobile pacing: ~15% faster phase-3 on narrow screens. Resolved once at
  // first client render via lazy initializer (SSR falls back to desktop).
  const [speed] = useState<number>(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 480px)").matches
      ? 0.85
      : 1,
  );

  const triggerBreak = useCallback(() => {
    if (triggeredRef.current) return;
    if (phase === "gone" || phase === "breaking") return;
    triggeredRef.current = true;
    setPhase("breaking");
  }, [phase]);

  // Mount: decide path (revisit / reduced-motion / normal)
  useEffect(() => {
    let alreadyOpened = false;
    try {
      alreadyOpened = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}

    if (alreadyOpened) {
      // Defer setState off the synchronous effect body.
      const t = setTimeout(() => setPhase("gone"), 0);
      return () => clearTimeout(t);
    }

    if (prefersReducedMotion) {
      // Skip the theatre: fade overlay for 200ms while hero reveals behind it.
      document.documentElement.classList.add("hero-revealed");
      triggeredRef.current = true;
      const t = setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {}
        setPhase("gone");
      }, 200);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => setPhase("idle"), 600);
    return () => clearTimeout(t);
  }, [prefersReducedMotion]);

  // Auto-trigger after 6s of idle so no one gets stranded on this screen.
  useEffect(() => {
    if (phase !== "idle") return;
    const t = setTimeout(() => triggerBreak(), 6000);
    return () => clearTimeout(t);
  }, [phase, triggerBreak]);

  // Orchestrate break sub-phases: pressed → cracking → flying, plus hero reveal
  // and final unmount on a single timeline so everything stays in sync. All
  // state transitions are scheduled into timers so none happen synchronously
  // in the effect body.
  useEffect(() => {
    if (phase !== "breaking") return;
    const s = speed;
    const t0 = setTimeout(() => setBreakStep("pressed"), 0);
    const t1 = setTimeout(() => setBreakStep("cracking"), 120 * s);
    const t2 = setTimeout(() => setBreakStep("flying"), 280 * s);
    const t3 = setTimeout(() => {
      document.documentElement.classList.add("hero-revealed");
    }, 600 * s);
    const t4 = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      setPhase("gone");
    }, 1400 * s);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [phase, speed]);

  // `inert` locks the main content from keyboard focus and screen readers
  // while the overlay is up. Cleared on unmount.
  useEffect(() => {
    if (phase === "gone") return;
    const main = document.querySelector("main");
    if (!main) return;
    main.setAttribute("inert", "");
    main.setAttribute("aria-hidden", "true");
    return () => {
      main.removeAttribute("inert");
      main.removeAttribute("aria-hidden");
    };
  }, [phase]);

  // Pull focus into the overlay for keyboard users.
  useEffect(() => {
    if (phase !== "appearing" || !overlayRef.current) return;
    const el = overlayRef.current;
    const r = requestAnimationFrame(() => el.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(r);
  }, [phase]);

  if (phase === "gone") return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerBreak();
    }
  };

  const animateName: "stable" | "pressed" | "cracking" | "flying" =
    breakStep === "none" ? "stable" : breakStep;

  return (
    <motion.div
      ref={overlayRef}
      data-seal-overlay
      role="button"
      tabIndex={0}
      aria-label="Открыть приглашение"
      onClick={triggerBreak}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center outline-none"
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === "breaking" || prefersReducedMotion ? 0 : 1,
      }}
      transition={{
        opacity: prefersReducedMotion
          ? { duration: 0.2, ease: "linear" }
          : {
              duration: 0.7 * speed,
              delay: phase === "breaking" ? 0.7 * speed : 0,
              ease: [0.4, 0, 0.2, 1],
            },
      }}
    >
      <span className="sr-only">
        Нажмите Enter или пробел, чтобы открыть приглашение
      </span>

      <div className="flex flex-col items-center">
        {/* Seal SVG */}
        <motion.svg
          viewBox="-110 -110 220 220"
          className="h-[140px] w-[140px] sm:h-[200px] sm:w-[200px]"
          aria-hidden="true"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <defs>
            <radialGradient id="seal-wax" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#9B4353" />
              <stop offset="55%" stopColor="#6E2C3C" />
              <stop offset="100%" stopColor="#4E1F2A" />
            </radialGradient>
            <radialGradient id="seal-highlight" cx="30%" cy="25%" r="32%">
              <stop offset="0%" stopColor="#D47D8A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#D47D8A" stopOpacity="0" />
            </radialGradient>
            <filter
              id="seal-edge"
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.04"
                numOctaves="2"
                seed="7"
              />
              <feDisplacementMap in="SourceGraphic" scale="3" />
            </filter>
            <filter
              id="seal-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="3"
                dy="5"
                stdDeviation="6"
                floodColor="#000"
                floodOpacity="0.55"
              />
            </filter>
            <filter id="crack-glow">
              <feGaussianBlur stdDeviation="1.5" />
            </filter>
            <clipPath id="half-left">
              <polygon points={CLIP_LEFT_POINTS} />
            </clipPath>
            <clipPath id="half-right">
              <polygon points={CLIP_RIGHT_POINTS} />
            </clipPath>
          </defs>

          {/* Breathing envelope — subtle pulse during idle only */}
          <motion.g
            animate={
              phase === "idle" && !prefersReducedMotion
                ? { scale: [1, 1.015, 1] }
                : { scale: 1 }
            }
            transition={
              phase === "idle" && !prefersReducedMotion
                ? { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0 }
            }
            style={{ transformOrigin: "0px 0px" }}
          >
            {/* Shimmer — soft highlight drifts on a small arc during idle */}
            {!prefersReducedMotion && (
              <motion.circle
                r="22"
                fill="url(#seal-highlight)"
                opacity={0.35}
                animate={
                  phase === "idle"
                    ? {
                        cx: [-22, -6, 14, -6, -22],
                        cy: [-38, -42, -36, -42, -38],
                      }
                    : { cx: -22, cy: -38 }
                }
                transition={
                  phase === "idle"
                    ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0 }
                }
                pointerEvents="none"
              />
            )}

            {/* Two halves, each carrying the full seal content, clipped. */}
            <motion.g
              filter="url(#seal-shadow)"
              variants={halfVariants("left", speed)}
              initial="stable"
              animate={animateName}
              style={{ transformOrigin: "0px 0px" }}
            >
              <g clipPath="url(#half-left)">
                <SealBody groomInitial={groomInitial} brideInitial={brideInitial} />
              </g>
            </motion.g>
            <motion.g
              filter="url(#seal-shadow)"
              variants={halfVariants("right", speed)}
              initial="stable"
              animate={animateName}
              style={{ transformOrigin: "0px 0px" }}
            >
              <g clipPath="url(#half-right)">
                <SealBody groomInitial={groomInitial} brideInitial={brideInitial} />
              </g>
            </motion.g>
          </motion.g>

          {/* Crack glow — brief gold flash as the crack draws */}
          <motion.path
            d={CRACK_PATH}
            stroke="#C9B87C"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#crack-glow)"
            initial={{ opacity: 0 }}
            animate={{
              opacity:
                breakStep === "cracking" || breakStep === "flying"
                  ? [0, 0.7, 0]
                  : 0,
            }}
            transition={{ duration: 0.35 * speed, ease: "easeOut" }}
            pointerEvents="none"
          />

          {/* Crack line — draws from top to bottom, then rides along on halves.
              Fades with the halves so it doesn't linger after they're gone. */}
          <motion.path
            d={CRACK_PATH}
            stroke="#2C0E14"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 1 }}
            animate={{
              pathLength:
                breakStep === "cracking" || breakStep === "flying" ? 1 : 0,
              opacity: breakStep === "flying" ? 0 : 1,
            }}
            transition={{
              pathLength: { duration: 0.16 * speed, ease: "easeOut" },
              opacity: {
                duration: 0.4 * speed,
                delay: breakStep === "flying" ? 0.3 * speed : 0,
              },
            }}
            pointerEvents="none"
          />
        </motion.svg>

        {/* Hint — appears 1.2s after mount, breathes opacity during idle */}
        {!prefersReducedMotion && (
          <motion.p
            className="mt-10 text-[13px] tracking-wide text-cream-muted sm:text-sm"
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
            }}
            initial={{ opacity: 0 }}
            animate={
              phase === "idle"
                ? { opacity: [0.5, 1, 0.5] }
                : phase === "breaking"
                  ? { opacity: 0 }
                  : { opacity: 0 }
            }
            transition={
              phase === "idle"
                ? {
                    duration: 2.5,
                    delay: 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : phase === "breaking"
                  ? { duration: 0.1, ease: "linear" }
                  : { duration: 0 }
            }
          >
            Нажмите, чтобы открыть
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
