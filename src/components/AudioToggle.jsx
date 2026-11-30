import { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle({ isPlaying, onToggle }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Silently handle missing /music.mp3 or browser autoplay restrictions
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="none"
        src="/music.mp3"
        onError={() => {
          // Gracefully ignore missing audio file until /public/music.mp3 is added
        }}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
        className="fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B5F]/65 bg-[#FFFDF9]/95 text-[#9E773D] shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#C59B5F] hover:bg-[#C59B5F] hover:text-[#FFFDF9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
      >
        {isPlaying ? (
          <Volume2 className="h-5 w-5 animate-pulse-soft" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </button>
    </>
  );
}
