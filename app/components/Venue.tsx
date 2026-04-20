import Image from "next/image";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { MapPin } from "./icons/MapPin";
import { ArrowUpRight } from "./icons/ArrowUpRight";

export function Venue() {
  return (
    <Section id="venue">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            место торжества
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-5xl leading-none text-cream sm:text-6xl">
            ULUU-too
          </h2>
          <p className="mt-4 font-script text-3xl text-cream-muted">Бишкек</p>
        </Reveal>

        <Reveal delay={0.25} className="mt-12 w-full">
          {/* TODO: заменить {{VENUE_PHOTO}} на фото заведения */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-sm">
            <Image
              src="https://placehold.co/1200x900/2C3A22/E8DFC7/png?text=ULUU-too"
              alt="Фото заведения ULUU-too"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              unoptimized
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/30"
            />
          </div>
        </Reveal>

        <Reveal delay={0.4} className="mt-10">
          <div className="flex items-start justify-center gap-3 text-cream-muted">
            <MapPin className="mt-1 h-5 w-5 flex-none text-gold" />
            <p className="max-w-xs text-left text-sm leading-relaxed">
              Пересечение улиц
              <br />
              <span className="text-cream">Жибек-Жолу и Молодой Гвардии</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.5} className="mt-10">
          {/* TODO: вставить ссылку 2ГИС / Google Maps / Яндекс.Карты */}
          <a
            href="{{VENUE_MAP_URL}}"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/60 px-8 py-3 text-sm uppercase tracking-[0.3em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
          >
            Открыть в картах
            <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
