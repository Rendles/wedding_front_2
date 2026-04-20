import { Section } from "./Section";
import { Reveal } from "./Reveal";

// TODO: заполнить реальное расписание
const SCHEDULE = [
  { time: "15:00 — 16:00", title: "Сбор гостей" },
  { time: "16:00 — 16:30", title: "Церемония" },
  { time: "16:30 — 17:30", title: "Фотосессия и аперитив" },
  { time: "17:30 — 23:00", title: "Банкет" },
];

export function Schedule() {
  return (
    <Section id="schedule">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            программа вечера
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Расписание дня
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-14">
        <ol className="relative mx-auto max-w-sm pl-8">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/10 via-gold/50 to-gold/10"
          />
          {SCHEDULE.map((item, i) => (
            <li
              key={i}
              className={`relative ${i !== SCHEDULE.length - 1 ? "pb-10" : ""}`}
            >
              <span
                aria-hidden="true"
                className="absolute -left-8 top-[6px] flex h-[15px] w-[15px] items-center justify-center"
              >
                <span className="h-[9px] w-[9px] rounded-full bg-gold shadow-[0_0_0_3px_var(--color-bg-deep)]" />
                <span className="absolute h-[15px] w-[15px] rounded-full border border-gold/50" />
              </span>
              <p className="font-script text-xl leading-none text-gold">
                {item.time}
              </p>
              <p className="mt-2 font-display text-xl text-cream sm:text-2xl">
                {item.title}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
