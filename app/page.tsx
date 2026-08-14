import HeroSection from './components/HeroSection';
import EventsSection from './components/EventsSection';
import MinistriesSection from './components/MinistriesSection';
import SermonSection from './components/SermonSection';
import StatsSection from './components/StatsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <EventsSection />
      <MinistriesSection />
      <SermonSection />
    </>
  );
}