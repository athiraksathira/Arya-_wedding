import { useScrollReveal } from '../hooks/useScrollReveal';

export default function StorySection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="story"
      ref={ref}
      className={`mx-auto max-w-3xl px-5 py-4 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="luxury-card relative rounded-2xl px-6 py-10 sm:px-12 sm:py-14 text-center">
        {/* Subtle Gold Corner Borders */}
        <span className="pointer-events-none absolute top-3 left-3 h-6 w-6 border-t border-l border-[#C59B5F]/60 rounded-tl-md" />
        <span className="pointer-events-none absolute top-3 right-3 h-6 w-6 border-t border-r border-[#C59B5F]/60 rounded-tr-md" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 border-b border-l border-[#C59B5F]/60 rounded-bl-md" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-[#C59B5F]/60 rounded-br-md" />

        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9E773D]">
          Our Journey
        </p>
        <h2 className="font-serif-editorial mb-8 text-3xl sm:text-5xl font-medium text-[#2C2520]">
          Dear Family &amp; Friends
        </h2>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#6E6259]">
          <p>
            It started with a simple conversation that neither of us expected
            would change our lives forever. Through shared laughter, endless
            late-night talks, and growing together through every season, two
            strangers fell deeply in love—and now, we are ready to begin our
            forever.
          </p>
          <p>
            With the blessings and boundless love of our parents, we are
            overjoyed to tie the knot and start this new chapter as husband and
            wife.
          </p>
          <p>
            Our journey wouldn&apos;t be half as meaningful without the people
            who have cheered us on, shaped who we are, and filled our lives with
            love. You hold a cherished place in our hearts, and join us as we
            begin forever...
          </p>
        </div>

        <p className="font-script mt-9 text-3xl sm:text-4xl text-[#9E773D]">
          With love, Arya &amp; Eldhose
        </p>
      </div>
    </section>
  );
}
