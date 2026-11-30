import { useState } from 'react';
import { CalendarHeart } from 'lucide-react';

const FALLBACK_HERO_URL =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80';

function BotanicalFlourish({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none h-20 w-20 sm:h-28 sm:w-28 text-[#C59B5F]/50 ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <path d="M12 108C12 58 44 16 108 12" strokeDasharray="3 3" strokeOpacity="0.6" />
      <path d="M18 96C26 70 46 42 96 18" />
      <path d="M36 62C28 52 32 38 44 36C44 48 40 56 36 62Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M64 38C56 28 62 16 74 16C74 26 70 34 64 38Z" fill="currentColor" fillOpacity="0.14" />
      <circle cx="24" cy="80" r="2" fill="currentColor" />
      <circle cx="84" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}

export default function HeroSection() {
  // Replace '/images/hero.jpg' in public/images/ with your couple portrait.
  const [imgSrc, setImgSrc] = useState('/images/hero.jpg');
  const [hasFinalFallbackError, setHasFinalFallbackError] = useState(false);

  const handleImageError = () => {
    if (imgSrc !== FALLBACK_HERO_URL) {
      setImgSrc(FALLBACK_HERO_URL);
    } else {
      setHasFinalFallbackError(true);
    }
  };

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-4xl px-5 pt-16 pb-8 sm:pt-24 sm:pb-12 text-center"
    >
      {/* Top & Bottom Botanical Gold Corner Flourishes */}
      <BotanicalFlourish className="absolute top-6 left-4 sm:top-10 sm:left-8" />
      <BotanicalFlourish className="absolute top-6 right-4 sm:top-10 sm:right-8 scale-x-[-1]" />
      <BotanicalFlourish className="absolute bottom-2 left-4 sm:left-8 scale-y-[-1]" />
      <BotanicalFlourish className="absolute bottom-2 right-4 sm:right-8 -scale-100" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Uppercase Tracking Tag */}
        <p className="mb-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#9E773D]">
          Engagement &amp; Wedding Celebrations
        </p>

        {/* Main Couple Names */}
        <h1 className="font-serif-editorial flex flex-wrap items-center justify-center gap-x-4 text-5xl sm:text-7xl md:text-[5.25rem] font-medium tracking-tight text-[#2C2520] leading-none">
          <span>Arya</span>
          <span className="font-script text-4xl sm:text-6xl md:text-7xl text-[#C59B5F] font-normal px-1">
            &amp;
          </span>
          <span>Eldhose</span>
        </h1>

        {/* Tagline */}
        <p className="font-serif-editorial mt-5 max-w-xl text-lg sm:text-xl italic leading-relaxed text-[#6E6259]">
          &ldquo;It started with a simple hello, and now it leads to forever.
          Celebrate our engagement with us.&rdquo;
        </p>

        {/* Arched Portrait Frame */}
        <div className="mt-10 mb-8 w-full max-w-[300px] sm:max-w-[340px]">
          <div className="rounded-t-full border border-[#C59B5F]/50 bg-[#FFFDF9] p-2.5 shadow-xl">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[#F3ECE0]">
              {!hasFinalFallbackError ? (
                <img
                  src={imgSrc}
                  alt="Arya and Eldhose"
                  onError={handleImageError}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FAF6F0] to-[#EFE5D5] p-6 text-center">
                  <span className="font-script text-5xl text-[#C59B5F]">
                    A &amp; E
                  </span>
                  <span className="mt-2 font-serif-editorial text-sm italic text-[#6E6259]">
                    Forever Begins
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 rounded-t-full ring-1 ring-inset ring-[#C59B5F]/20" />
            </div>
          </div>
        </div>

        {/* Highlighted Date Pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C59B5F]/55 bg-[#FFFDF9] px-6 py-2.5 shadow-sm">
          <CalendarHeart className="h-4 w-4 text-[#C59B5F]" />
          <span className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#2C2520]">
            January 21, 2027 &bull; Pulickalkavala
          </span>
        </div>
      </div>
    </section>
  );
}
