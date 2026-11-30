import { useState } from 'react';
import AudioToggle from './components/AudioToggle';
import CalendarSection from './components/CalendarSection';
import CountdownFooter from './components/CountdownFooter';
import EventsSection from './components/EventsSection';
import GalleryHighlights from './components/GalleryHighlights';
import HeroSection from './components/HeroSection';
import MonogramDivider from './components/MonogramDivider';
import OpeningCover from './components/OpeningCover';
import StorySection from './components/StorySection';

export default function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenInvitation = () => {
    setIsCoverOpen(false);
    setIsPlaying(true);
  };

  const handleToggleAudio = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C2520]">
      {isCoverOpen && <OpeningCover onOpen={handleOpenInvitation} />}

      <AudioToggle isPlaying={isPlaying} onToggle={handleToggleAudio} />

      <main
        className={`transition-opacity duration-1000 ${
          isCoverOpen ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <HeroSection />
        <MonogramDivider />

        <CalendarSection />
        <MonogramDivider />

        <StorySection />
        <MonogramDivider />

        <EventsSection />
        <MonogramDivider />

        <GalleryHighlights />
        <MonogramDivider />

        <CountdownFooter />
      </main>
    </div>
  );
}
