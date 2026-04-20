import Image from "next/image";
import type { CSSProperties } from "react";

const GROOM = "{{GROOM_NAME}}";
const BRIDE = "{{BRIDE_NAME}}";
const SUBTITLE = "Приглашаем вас на нашу свадьбу";

// Staggered reveal delays driven by CSS var --intro-delay (see globals.css).
// Matches SealIntro phase-3 choreography: items cascade in after the seal cracks.
const delay = (ms: number) => ({ "--intro-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center px-6 text-center sm:px-8">
        <div data-hero-reveal style={delay(0)}>
          <span className="block text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            приглашение
          </span>
        </div>

        <div
          data-hero-reveal
          style={delay(150)}
          className="mt-10 flex flex-col items-center"
        >
          <h1 className="font-display text-5xl leading-[1.05] text-cream sm:text-6xl">
            {GROOM}
          </h1>
          <div
            aria-hidden="true"
            className="my-5 flex w-full max-w-xs items-center gap-4"
          >
            <span className="h-px flex-1 bg-gold/60" />
            <span className="font-display text-3xl italic text-gold">&</span>
            <span className="h-px flex-1 bg-gold/60" />
          </div>
          <h1 className="font-display text-5xl leading-[1.05] text-cream sm:text-6xl">
            {BRIDE}
          </h1>
        </div>

        <div data-hero-reveal style={delay(300)} className="relative mt-14 w-full">
          {/* TODO: заменить {{HERO_PHOTO}} на фото пары */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-sm">
            <Image
              src="https://placehold.co/800x1000/2C3A22/E8DFC7/png?text=Photo"
              alt="Фото пары"
              width={800}
              height={1000}
              className="h-full w-full object-cover"
              priority
              unoptimized
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-sm border border-gold/20"
            />
          </div>
        </div>

        <div data-hero-reveal style={delay(450)} className="mt-14">
          <p className="font-display text-lg italic text-cream-muted">
            {SUBTITLE}
          </p>
          <p className="mt-4 font-script text-5xl leading-none text-gold sm:text-6xl">
            8 августа 2026
          </p>
        </div>

        <div data-hero-reveal style={delay(600)} className="mt-12">
          <a
            href="#rsvp"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/60 px-8 py-3 text-sm uppercase tracking-[0.3em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
          >
            Подтвердить присутствие
            <span
              aria-hidden="true"
              className="inline-block translate-y-[1px] text-gold transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
