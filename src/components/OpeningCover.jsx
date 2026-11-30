import { useState } from 'react';
import { Sparkles } from 'lucide-react';

const PARTICLES = [
  { top: '14%', left: '18%', size: 'w-1.5 h-1.5', delay: '0s', duration: '5.5s' },
  { top: '24%', left: '78%', size: 'w-2 h-2', delay: '1.2s', duration: '6.5s' },
  { top: '68%', left: '15%', size: 'w-2 h-2', delay: '0.6s', duration: '7s' },
  { top: '75%', left: '82%', size: 'w-1.5 h-1.5', delay: '2s', duration: '5.8s' },
  { top: '45%', left: '10%', size: 'w-1 h-1', delay: '1.5s', duration: '6.2s' },
  { top: '38%', left: '88%', size: 'w-1 h-1', delay: '0.4s', duration: '6.8s' },
  { top: '84%', left: '48%', size: 'w-1.5 h-1.5', delay: '1.8s', duration: '5.4s' },
  { top: '12%', left: '52%', size: 'w-1 h-1', delay: '2.4s', duration: '6s' },
];

function CornerFlourish({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none h-24 w-24 sm:h-32 sm:w-32 text-[#C59B5F]/55 ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M8 112V36C8 20.536 20.536 8 36 8H112" strokeWidth="1.2" />
      <path d="M16 104V40C16 26.745 26.745 16 40 16H104" strokeOpacity="0.45" />
      <path d="M24 24C34 24 42 32 42 42C32 42 24 34 24 24Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M46 18C52 24 58 24 64 18" strokeLinecap="round" />
      <path d="M18 46C24 52 24 58 18 64" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}

export default function OpeningCover({ onOpen }) {
  const [isClosing, setIsClosing] = useState(false);

  const handleOpenClick = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onOpen();
    }, 750);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#FAF6F0] px-6 transition-all duration-700 ease-in-out ${
        isClosing ? 'pointer-events-none opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Subtle Radial Warm Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(197, 155, 95, 0.12) 0%, rgba(250, 246, 240, 0) 65%)',
        }}
      />

      {/* Decorative Gold Corner Frames */}
      <CornerFlourish className="absolute top-4 left-4 sm:top-8 sm:left-8" />
      <CornerFlourish className="absolute top-4 right-4 sm:top-8 sm:right-8 rotate-90" />
      <CornerFlourish className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 -rotate-90" />
      <CornerFlourish className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 rotate-180" />

      {/* Floating Gold-Dust Particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className={`pointer-events-none absolute rounded-full bg-[#C59B5F]/50 animate-float-slow ${p.size}`}
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      {/* Center Content */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Circular A & E Monogram */}
        <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#C59B5F]/70 bg-[#FFFDF9] shadow-md">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C59B5F]/30">
            <span className="font-serif-editorial text-xl font-semibold tracking-widest text-[#9E773D]">
              A &amp; E
            </span>
          </div>
        </div>

        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#9E773D]">
          You Are Cordially Invited
        </p>

        {/* Couple Name Heading */}
        <h1 className="font-script text-5xl sm:text-6xl md:text-7xl text-[#2C2520] leading-tight">
          Arya &amp; Eldhose
        </h1>

        {/* Ornamental Line */}
        <div className="my-5 flex items-center gap-3">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C59B5F]" />
          <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C59B5F]" />
        </div>

        {/* Exact Quote */}
        <p className="font-serif-editorial mb-9 max-w-md text-lg sm:text-xl italic leading-relaxed text-[#6E6259]">
          &ldquo;It started with a simple hello, and now it leads to forever.
          Celebrate our engagement with us.&rdquo;
        </p>

        {/* Open Invitation CTA */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="group relative overflow-hidden rounded-full border border-[#C59B5F] bg-transparent px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E773D] transition-all duration-300 hover:text-[#FFFDF9] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#C59B5F] to-[#9E773D] transition-transform duration-300 ease-out group-hover:translate-x-0" />
          <span className="relative z-10">Open Invitation</span>
        </button>
      </div>
    </div>
  );
}
