import { CalendarPlus, Heart } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ENGAGEMENT_GCAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent("Arya & Eldhose — Engagement Ceremony") +
  '&dates=20270121T103000/20270121T133000' +
  '&ctz=Asia/Kolkata' +
  '&location=' +
  encodeURIComponent("St. Mary's Syro-Malabar Church, Pulickalkavala") +
  '&details=' +
  encodeURIComponent(
    "Join us in celebrating the Engagement Ceremony of Arya & Eldhose!"
  );

const WEDDING_GCAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent("Arya & Eldhose — Wedding & Reception") +
  '&dates=20270201T103000/20270201T153000' +
  '&ctz=Asia/Kolkata' +
  '&location=' +
  encodeURIComponent(
    "St. Peter's & St. Paul's Jacobite Syrian Cathedral, Neeramukal"
  ) +
  '&details=' +
  encodeURIComponent(
    "Holy Matrimony at 10:30 AM followed by Wedding Reception at 12:30 PM onwards."
  );

function buildCalendarCells(startDayOfWeek, totalDays) {
  const cells = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= totalDays; day++) {
    cells.push(day);
  }
  return cells;
}

function MonthCard({
  monthLabel,
  yearLabel,
  startDayOfWeek,
  totalDays,
  highlightedDay,
  caption,
  buttonLabel,
  calendarUrl,
}) {
  const cells = buildCalendarCells(startDayOfWeek, totalDays);

  return (
    <div className="luxury-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1">
      <div>
        {/* Card Header */}
        <div className="mb-6 flex items-baseline justify-between border-b border-[#C59B5F]/25 pb-4">
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#2C2520]">
            {monthLabel}
          </h3>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9E773D]">
            {yearLabel}
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="mb-3 grid grid-cols-7 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-1 text-[11px] font-semibold uppercase tracking-wider text-[#6E6259]"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Day Grid */}
        <div className="grid grid-cols-7 gap-y-2 text-center">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const isHighlighted = day === highlightedDay;

            return (
              <div
                key={day}
                className="flex h-10 items-center justify-center"
              >
                {isHighlighted ? (
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#C59B5F] bg-[#C59B5F]/15 font-semibold text-[#9E773D] shadow-sm">
                    <span className="text-sm">{day}</span>
                    <Heart
                      className="absolute -top-1.5 -right-1.5 h-4 w-4 fill-[#C59B5F] text-[#FFFDF9]"
                      strokeWidth={1.8}
                    />
                  </div>
                ) : (
                  <span className="text-sm text-[#2C2520]/85">{day}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Highlight Caption */}
        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#FAF6F0] px-4 py-2.5 text-center border border-[#C59B5F]/20">
          <Heart className="h-3.5 w-3.5 fill-[#C59B5F] text-[#C59B5F]" />
          <span className="font-serif-editorial text-base italic font-medium text-[#2C2520]">
            {caption}
          </span>
        </div>
      </div>

      {/* Add to Google Calendar Button */}
      <a
        href={calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C59B5F] bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E773D] transition-all duration-300 hover:bg-[#C59B5F] hover:text-[#FFFDF9]"
      >
        <CalendarPlus className="h-4 w-4" />
        <span>{buttonLabel}</span>
      </a>
    </div>
  );
}

export default function CalendarSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="calendars"
      ref={ref}
      className={`mx-auto max-w-5xl px-5 py-4 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="mb-10 text-center">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9E773D]">
          Save The Dates
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#2C2520]">
          Mark Your Calendars
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* January 2027: Jan 1, 2027 is Friday (index 5), 31 days */}
        <MonthCard
          monthLabel="January"
          yearLabel="2027"
          startDayOfWeek={5}
          totalDays={31}
          highlightedDay={21}
          caption="Engagement Ceremony — Thu, Jan 21"
          buttonLabel="Add Engagement to Calendar"
          calendarUrl={ENGAGEMENT_GCAL_URL}
        />

        {/* February 2027: Feb 1, 2027 is Monday (index 1), 28 days */}
        <MonthCard
          monthLabel="February"
          yearLabel="2027"
          startDayOfWeek={1}
          totalDays={28}
          highlightedDay={1}
          caption="Wedding & Reception — Mon, Feb 1"
          buttonLabel="Add Wedding to Calendar"
          calendarUrl={WEDDING_GCAL_URL}
        />
      </div>
    </section>
  );
}
