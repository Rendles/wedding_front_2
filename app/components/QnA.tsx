"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Plus } from "./icons/Plus";

type QA = { q: string; a: string };

// TODO: заполнить ответы
const ITEMS: QA[] = [
  {
    q: "Что с подарками?",
    a: "{{TODO_GIFTS}}",
  },
  {
    q: "Можно ли дарить цветы?",
    a: "{{TODO_FLOWERS}}",
  },
  {
    q: "Будет ли парковка?",
    a: "{{TODO_PARKING}}",
  },
  {
    q: "Можно ли с детьми?",
    a: "{{TODO_CHILDREN}}",
  },
  {
    q: "Во сколько нужно приехать?",
    a: "{{TODO_ARRIVAL}}",
  },
];

export function QnA() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="qna">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            частые вопросы
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Нужно знать
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-12">
        <ul className="mx-auto max-w-lg">
          {ITEMS.map((item, i) => (
            <QnAItem
              key={i}
              index={i}
              total={ITEMS.length}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

function QnAItem({
  index,
  total,
  item,
  open,
  onToggle,
}: {
  index: number;
  total: number;
  item: QA;
  open: boolean;
  onToggle: () => void;
}) {
  const reduced = useReducedMotion();
  const isLast = index === total - 1;

  return (
    <li className={`border-t border-gold/15 ${isLast ? "border-b" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-display text-lg text-cream sm:text-xl">
          {item.q}
        </span>
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border border-gold/40 text-gold transition-transform duration-500 ${
            open ? "rotate-45" : ""
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduced ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-10 text-[0.95rem] leading-relaxed text-cream-muted">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
