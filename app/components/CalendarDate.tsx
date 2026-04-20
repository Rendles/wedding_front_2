import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Heart } from "./icons/Heart";

// Август 2026: 1-е число — суббота, в месяце 31 день.
const WEEKDAYS = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
const FIRST_DAY_COLUMN = 6; // 1 августа — суббота (6-я колонка при старте с ПН)
const DAYS_IN_MONTH = 31;
const WEDDING_DAY = 8;

function buildCells() {
  const cells: (number | null)[] = [];
  for (let i = 1; i < FIRST_DAY_COLUMN; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function CalendarDate() {
  const cells = buildCells();

  return (
    <Section id="date">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            день свадьбы
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <p className="font-display text-5xl leading-none text-cream sm:text-6xl">
            08 <span className="text-gold">·</span> 08{" "}
            <span className="text-gold">·</span> 2026
          </p>
          <p className="mt-4 font-script text-3xl text-cream-muted">суббота</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 w-full">
          <div className="mx-auto max-w-sm">
            <div className="grid grid-cols-7 gap-y-2 text-[0.65rem] uppercase tracking-[0.2em] text-cream-muted/70">
              {WEEKDAYS.map((w, i) => (
                <div
                  key={w}
                  className={`py-2 text-center ${
                    i >= 5 ? "text-gold/80" : ""
                  }`}
                >
                  {w}
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-y-3">
              {cells.map((d, i) => {
                if (d === null) {
                  return <div key={`e-${i}`} aria-hidden="true" />;
                }
                const col = i % 7;
                const isWeekend = col >= 5;
                const isWedding = d === WEDDING_DAY;

                return (
                  <div
                    key={d}
                    className="relative flex aspect-square items-center justify-center"
                  >
                    {isWedding && (
                      <Heart
                        className="absolute inset-0 h-full w-full scale-[1.35] text-gold"
                        strokeWidth={1.2}
                      />
                    )}
                    <span
                      className={`relative font-display text-lg ${
                        isWedding
                          ? "text-gold"
                          : isWeekend
                            ? "text-cream"
                            : "text-cream-muted"
                      }`}
                    >
                      {d}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3} className="mt-10 max-w-xs">
          <p className="text-sm leading-relaxed text-cream-muted">
            Сохраните этот день — мы будем очень рады видеть вас рядом.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
