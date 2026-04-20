import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { TelegramIcon } from "./icons/Telegram";
import { WhatsAppIcon } from "./icons/WhatsApp";

export function MediaChat() {
  return (
    <Section id="media-chat">
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <span className="text-[0.7rem] uppercase tracking-[0.4em] text-gold">
            общий чат
          </span>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Фото и видео дня
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 max-w-md">
          <p className="text-[0.95rem] leading-relaxed text-cream-muted">
            Мы создали общий чат для обмена фото и видео со свадьбы.
            Присоединяйтесь, чтобы не пропустить материалы и поделиться своими
            кадрами.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-10">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:gap-4">
            <a
              href="{{TELEGRAM_CHAT_URL}}"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-gold/60 px-7 py-3 text-sm uppercase tracking-[0.25em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
            >
              <TelegramIcon className="h-5 w-5 text-gold" />
              Telegram
            </a>
            <a
              href="{{WHATSAPP_CHAT_URL}}"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-gold/60 px-7 py-3 text-sm uppercase tracking-[0.25em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
            >
              <WhatsAppIcon className="h-5 w-5 text-gold" />
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
