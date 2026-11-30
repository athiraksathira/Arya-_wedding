import { Calendar, Clock, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const EVENTS = [
  {
    title: 'Engagement Ceremony',
    date: 'January 21, 2027 (Thursday)',
    time: '10:30 AM',
    venue: "St. Mary's Syro-Malabar Church, Pulickalkavala",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=St.+Mary's+Syro-Malabar+Church+Pulickalkavala",
  },
  {
    title: 'Holy Matrimony (Wedding)',
    date: 'February 1, 2027 (Monday)',
    time: '10:30 AM',
    venue: "St. Peter's & St. Paul's Jacobite Syrian Cathedral, Neeramukal",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=St.+Peter's+%26+St.+Paul's+Jacobite+Syrian+Cathedral+Neeramukal",
  },
  {
    title: 'Wedding Reception',
    date: 'February 1, 2027 (Monday)',
    time: '12:30 PM Onwards',
    venue:
      "St. Peter's & St. Paul's Jacobite Syrian Cathedral Auditorium, Neeramukal",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=St.+Peter's+%26+St.+Paul's+Jacobite+Syrian+Cathedral+Auditorium+Neeramukal",
  },
];

export default function EventsSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="events"
      ref={ref}
      className={`mx-auto max-w-6xl px-5 py-4 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="mb-10 text-center">
        <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#2C2520]">
          When &amp; Where
        </h2>
        <p className="mt-2.5 text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#9E773D]">
          &#10022; Celebrating Love, Together &#10022;
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {EVENTS.map((event) => (
          <div
            key={event.title}
            className="luxury-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B5F]/70"
          >
            <div>
              <h3 className="font-serif-editorial text-2xl sm:text-[1.7rem] font-semibold text-[#2C2520]">
                {event.title}
              </h3>

              <div className="mx-auto my-4 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C59B5F] to-transparent" />

              <div className="mt-5 space-y-3.5 text-sm text-[#6E6259]">
                <div className="flex items-center justify-center gap-2 text-[#2C2520] font-medium">
                  <Calendar className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <span>{event.date}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <span>{event.time}</span>
                </div>

                <div className="flex items-start justify-center gap-2 pt-1">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <span className="leading-relaxed">{event.venue}</span>
                </div>
              </div>
            </div>

            <a
              href={event.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C59B5F]/75 bg-[#FAF6F0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E773D] transition-all duration-300 hover:bg-[#C59B5F] hover:text-[#FFFDF9]"
            >
              <span aria-hidden="true">📍</span>
              <span>Open in Google Maps</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
