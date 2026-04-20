"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

type Palette = {
  id: string;
  name: string;
  ru: string;
  hex: string;
  womens: string[];
  mens: string[];
};

// TODO: заменить на референсы
const refImage = (hex: string, label: string) =>
  `https://placehold.co/600x800/${hex.replace("#", "")}/E8DFC7/png?text=${encodeURIComponent(label)}`;

const PALETTE: Palette[] = [
  {
    id: "olive",
    name: "Olive",
    ru: "Олива",
    hex: "#4A5D23",
    womens: [refImage("#4A5D23", "Dress 1"), refImage("#4A5D23", "Dress 2")],
    mens: [refImage("#4A5D23", "Suit 1"), refImage("#4A5D23", "Suit 2")],
  },
  {
    id: "sage",
    name: "Sage",
    ru: "Шалфей",
    hex: "#9CAF88",
    womens: [refImage("#9CAF88", "Dress 1"), refImage("#9CAF88", "Dress 2")],
    mens: [refImage("#9CAF88", "Suit 1"), refImage("#9CAF88", "Suit 2")],
  },
  {
    id: "champagne",
    name: "Champagne",
    ru: "Шампань",
    hex: "#E8DCC4",
    womens: [refImage("#E8DCC4", "Dress 1"), refImage("#E8DCC4", "Dress 2")],
    mens: [refImage("#E8DCC4", "Suit 1"), refImage("#E8DCC4", "Suit 2")],
  },
  {
    id: "terracotta",
    name: "Terracotta",
    ru: "Терракота",
    hex: "#B56B4A",
    womens: [refImage("#B56B4A", "Dress 1"), refImage("#B56B4A", "Dress 2")],
    mens: [refImage("#B56B4A", "Suit 1"), refImage("#B56B4A", "Suit 2")],
  },
  {
    id: "burgundy",
    name: "Burgundy",
    ru: "Бургунди",
    hex: "#6E2C3C",
    womens: [refImage("#6E2C3C", "Dress 1"), refImage("#6E2C3C", "Dress 2")],
    mens: [refImage("#6E2C3C", "Suit 1"), refImage("#6E2C3C", "Suit 2")],
  },
];

export function DressCode() {
  const [selected, setSelected] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const active = PALETTE.find((p) => p.id === selected) ?? null;

  return (
    <Section id="dress-code">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            дресс-код
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Палитра вечера
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 max-w-md">
          <p className="text-[0.95rem] leading-relaxed text-cream-muted">
            Дресс-код — пожелание, а не требование. Мы будем рады вам в любом
            наряде, но если захотите поддержать палитру вечера — нам будет
            особенно приятно.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-14 w-full">
          <ul className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6 sm:gap-x-6">
            {PALETTE.map((p) => {
              const isActive = p.id === selected;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(isActive ? null : p.id)}
                    aria-pressed={isActive}
                    aria-label={`Показать примеры: ${p.ru}`}
                    className="group flex flex-col items-center gap-3"
                  >
                    <span className="relative block">
                      <span
                        className={`absolute -inset-2 rounded-full border transition-all duration-500 ${
                          isActive
                            ? "scale-100 border-gold opacity-100"
                            : "scale-90 border-gold/0 opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className="block h-12 w-12 rounded-full ring-1 ring-inset ring-black/20 transition-transform duration-500 group-hover:scale-105 sm:h-14 sm:w-14"
                        style={{ backgroundColor: p.hex }}
                      />
                    </span>
                    <span
                      className={`text-[0.7rem] uppercase tracking-[0.25em] transition-colors ${
                        isActive ? "text-gold" : "text-cream-muted"
                      }`}
                    >
                      {p.ru}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <AnimatePresence initial={false} mode="wait">
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: reduced ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full overflow-hidden"
            >
              <div className="mt-12 border-t border-gold/20 pt-10 text-left">
                <div className="mb-6 flex items-baseline justify-between">
                  <p className="font-display text-xl text-cream">
                    {active.ru}{" "}
                    <span className="text-cream-muted">· {active.name}</span>
                  </p>
                  <span
                    className="inline-block h-3 w-3 rounded-full ring-1 ring-inset ring-black/20"
                    style={{ backgroundColor: active.hex }}
                    aria-hidden="true"
                  />
                </div>

                <OutfitGroup title="Женский образ" images={active.womens} />
                <div className="h-8" />
                <OutfitGroup title="Мужской образ" images={active.mens} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

function OutfitGroup({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  return (
    <div>
      <p className="mb-3 text-[0.7rem] uppercase tracking-[0.3em] text-gold">
        {title}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {images.map((src, i) => (
          <div
            key={`${title}-${i}`}
            className="relative aspect-[3/4] overflow-hidden rounded-sm"
          >
            <Image
              src={src}
              alt={`${title}, референс ${i + 1}`}
              width={600}
              height={800}
              className="h-full w-full object-cover"
              unoptimized
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
