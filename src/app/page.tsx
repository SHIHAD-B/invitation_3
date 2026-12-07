import Calendar from "@/components/Calendar";
import Ceremony from "@/components/Ceremony";
import Closing from "@/components/Closing";
import Countdown from "@/components/Countdown";
import Guestbook from "@/components/Guestbook";
import Hero from "@/components/Hero";
import IntroSeal from "@/components/IntroSeal";
import Moments from "@/components/Moments";
import MusicPlayer from "@/components/MusicPlayer";
import Opening from "@/components/Opening";
import ReceptionDate from "@/components/ReceptionDate";
import Rsvp from "@/components/Rsvp";
import Sacred from "@/components/Sacred";
import Union from "@/components/Union";
import Venue from "@/components/Venue";

export default function Home() {
  return (
    <>
      <main>
        <Opening stage={<Hero />}>
          <Sacred />
          <Ceremony />
          <Union stage={<ReceptionDate />}>
            <Countdown />
            <Moments />
            <Calendar />
            <Venue />
            <Rsvp />
            <Guestbook />
            <Closing />
          </Union>
        </Opening>
      </main>
      <IntroSeal />
      <MusicPlayer />
    </>
  );
}
