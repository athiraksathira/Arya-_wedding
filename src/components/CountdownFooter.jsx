import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TARGETS = {
  engagement: {
    label: 'Engagement',
    dateStr: '2027-01-21T10:30:00+05:30',
    subtitle: 'January 21, 2027 • 10:30 AM IST',
  },
  wedding: {
    label: 'Wedding',
    dateStr: '2027-02-01T10:30:00+05:30',
    subtitle: 'February 1, 2027 • 10:30 AM IST',
  },
};

function getTimeRemaining(targetDateStr) {
  const diff = new Date(targetDateStr).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

export default function CountdownFooter() {
  const [ref, isVisible] = useScrollReveal();
  const [activeTab, setActiveTab] = useState('engagement');
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(TARGETS.engagement.dateStr)
  );

  useEffect(() => {
    const targetDateStr = TARGETS[activeTab].dateStr;
    setTimeLeft(getTimeRemaining(targetDateStr));

    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(targetDateStr));
    }, 1000);

    return () => clearInterval(timer);
  }, [activeTab]);

  const boxes = [
    { label: 'Days', value: padTwo(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Min', value: padTwo(timeLeft.minutes) },
    { label: 'Sec', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      ref={ref}
      className={`mx-auto max-w-4xl px-5 pt-4 pb-16 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="text-center">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#2C2520]">
          Until Our Big Day
        </h2>
        <p className="font-serif-editorial mt-2 text-base sm:text-lg italic text-[#6E6259]">
          Counting Down to Our Forever...
        </p>

        {/* Interactive Tab Switcher */}
        <div className="mt-7 inline-flex rounded-full border border-[#C59B5F]/45 bg-[#FFFDF9] p-1 shadow-sm">
          {Object.entries(TARGETS).map(([key, item]) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C59B5F] text-[#FFFDF9] shadow-sm'
                    : 'text-[#6E6259] hover:text-[#2C2520]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#9E773D]">
          {TARGETS[activeTab].subtitle}
        </p>

        {/* 4 Gold-Bordered Countdown Boxes */}
        <div className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-3 sm:gap-5">
          {boxes.map((box) => (
            <div
              key={box.label}
              className="luxury-card flex flex-col items-center justify-center rounded-2xl py-5 sm:py-6"
            >
              <span className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#2C2520] tabular-nums">
                {box.value}
              </span>
              <span className="mt-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#9E773D]">
                {box.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-[#C59B5F]/25 pt-12 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#C59B5F]/65 bg-[#FFFDF9]">
          <span className="font-serif-editorial text-base font-semibold tracking-wider text-[#9E773D]">
            A &amp; E
          </span>
        </div>

        <p className="font-script text-3xl sm:text-4xl text-[#2C2520]">
          Arya &amp; Eldhose
        </p>

        <p className="mt-2 text-xs font-medium uppercase tracking-[0.24em] text-[#6E6259]">
          January 21, 2027 &bull; February 1, 2027
        </p>
      </footer>
    </section>
  );
}
