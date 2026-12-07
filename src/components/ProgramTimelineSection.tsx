import {useRef, useState} from 'react';
import {AnimatePresence, motion, useScroll, useSpring} from 'motion/react';
import {CalendarPlus, Clock, MapPin, Printer} from 'lucide-react';
import {CEREMONY_DAYS, downloadEventIcs} from '../data/ceremonies';
import {CornerOrnament, FloralDivider} from './OrnamentalMotifs';

export function ProgramTimelineSection() {
  const [selectedDayId, setSelectedDayId] = useState<string>('all');
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const visibleDays =
    selectedDayId === 'all'
      ? CEREMONY_DAYS
      : CEREMONY_DAYS.filter((day) => day.id === selectedDayId);

  return (
    <section id="programme" className="relative ivory-noise-surface py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7}}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6116] mb-2">
            Calendrier Officiel · Du 17 au 21 décembre 2026
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A0A12] text-balance">
            Programme des Cérémonies
          </h2>
          <div className="my-5 max-w-xs mx-auto">
            <FloralDivider tone="gold" />
          </div>
          <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#4E222C]">
            Retrouvez ci-dessous le déroulement détaillé de chaque journée de célébration.
          </p>
        </motion.div>

        {/* Interactive Day Filter + Print Action */}
        <div className="no-print mb-12 flex flex-col items-center justify-between gap-4 border-y border-[#D4A843]/30 py-4 sm:flex-row">
          <div
            role="tablist"
            aria-label="Filtrer par journée"
            className="flex flex-wrap items-center justify-center gap-1.5 rounded-sm bg-[#F5EBDD] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDayId === 'all'}
              onClick={() => setSelectedDayId('all')}
              className={`whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                selectedDayId === 'all'
                  ? 'bg-[#A00024] text-[#FFFCF5] shadow-sm'
                  : 'text-[#4E222C] hover:text-[#A00024]'
              }`}
            >
              Tous les jours
            </button>
            {CEREMONY_DAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={selectedDayId === day.id}
                onClick={() => setSelectedDayId(day.id)}
                className={`whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  selectedDayId === day.id
                    ? 'bg-[#A00024] text-[#FFFCF5] shadow-sm'
                    : 'text-[#4E222C] hover:text-[#A00024]'
                }`}
              >
                {day.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#FFFCF5] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#A00024] transition-colors hover:bg-[#A00024] hover:text-[#FFFCF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Imprimer le programme</span>
          </button>
        </div>

        {/* Vertical Scroll-Animated Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-11">
          {/* Base muted track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 sm:left-4 w-px bg-[#D4A843]/25"
          />
          {/* Scroll-linked animated golden fill */}
          <motion.div
            aria-hidden="true"
            style={{scaleY: lineScaleY, transformOrigin: '50% 0%'}}
            className="absolute top-2 bottom-2 left-2 sm:left-4 w-[2px] -ml-[0.5px] bg-gradient-to-b from-[#D4A843] via-[#A00024] to-[#F1D58A]"
          />

          <AnimatePresence mode="popLayout">
            <div className="space-y-10 sm:space-y-12">
              {visibleDays.map((day, dayIndex) => (
                <motion.div
                  key={day.id}
                  layout
                  initial={{opacity: 0, y: 24}}
                  whileInView={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -12}}
                  viewport={{once: true, margin: '-50px'}}
                  transition={{
                    duration: 0.6,
                    delay: dayIndex * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative print-break-inside-avoid"
                >
                  {/* Timeline diamond node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] sm:-left-[34px] top-5 flex h-4 w-4 items-center justify-center rotate-45 border border-[#D4A843] bg-[#A00024] shadow-sm"
                  >
                    <span className="h-1.5 w-1.5 bg-[#F1D58A]" />
                  </span>

                  {/* Day Card */}
                  <div className="group relative overflow-hidden rounded-sm border border-[#D4A843]/60 bg-[#FFFCF5] shadow-[0_14px_38px_rgba(42,10,18,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(160,0,36,0.1)]">
                    {/* Burgundy Date Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4A843]/40 bg-gradient-to-r from-[#8B001F] via-[#A00024] to-[#8B001F] px-5 py-4 sm:px-7">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-lg italic text-[#F1D58A]">
                          0{CEREMONY_DAYS.findIndex((d) => d.id === day.id) + 1}.
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-wider text-[#FFFCF5]">
                          {day.dateLabel}
                        </h3>
                      </div>
                      <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#F1D58A]">
                        {day.events.length}{' '}
                        {day.events.length > 1 ? 'Cérémonies' : 'Cérémonie'}
                      </span>
                    </div>

                    {/* Events list */}
                    <div className="relative divide-y divide-[#D4A843]/25 px-5 py-2 sm:px-7">
                      <CornerOrnament position="br" />
                      {day.events.map((event) => (
                        <div
                          key={event.id}
                          className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span
                                className={`inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
                                  event.isTimePending
                                    ? 'italic text-[#8A6116]'
                                    : 'text-[#A00024]'
                                }`}
                              >
                                <Clock
                                  className="h-3.5 w-3.5 text-[#D4A843] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{event.time}</span>
                              </span>
                              <span className="text-[#D4A843]" aria-hidden="true">
                                —
                              </span>
                              <h4 className="font-display text-2xl font-semibold text-[#2A0A12]">
                                {event.title}
                              </h4>
                            </div>

                            <p
                              className={`flex items-center gap-1.5 text-sm ${
                                event.isLocationPending
                                  ? 'italic text-[#7D5E4A]'
                                  : 'text-[#4E222C]'
                              }`}
                            >
                              <MapPin
                                className="h-3.5 w-3.5 text-[#A00024] shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                Lieu :{' '}
                                <strong className="font-medium text-[#2A0A12]">
                                  {event.location}
                                </strong>
                              </span>
                            </p>
                          </div>

                          {event.icsStart && (
                            <button
                              type="button"
                              onClick={() => downloadEventIcs(event, day)}
                              className="no-print inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-sm border border-[#D4A843]/55 bg-[#F5EBDD]/75 px-3.5 py-2 text-xs font-medium text-[#7A1E32] transition-colors hover:bg-[#A00024] hover:text-[#FFFCF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
                            >
                              <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Ajouter au calendrier</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
