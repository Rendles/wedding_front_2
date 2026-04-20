import { Hero } from "./components/Hero";
import { CalendarDate } from "./components/CalendarDate";
import { Venue } from "./components/Venue";
import { DressCode } from "./components/DressCode";
import { Schedule } from "./components/Schedule";
import { MediaChat } from "./components/MediaChat";
import { QnA } from "./components/QnA";
import { Rsvp } from "./components/Rsvp";
import { Divider } from "./components/Divider";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Divider variant="sprig" />
      <CalendarDate />
      <Divider variant="diamond" />
      <Venue />
      <Divider variant="leaves" />
      <DressCode />
      <Divider variant="flourish" />
      <Schedule />
      <Divider variant="sprig" />
      <MediaChat />
      <Divider variant="diamond" />
      <QnA />
      <Divider variant="leaves" />
      <Rsvp />
      <footer className="px-6 pb-16 pt-8 text-center text-[0.65rem] uppercase tracking-[0.3em] text-cream-muted/50">
        с любовью · 2026
      </footer>
    </main>
  );
}
