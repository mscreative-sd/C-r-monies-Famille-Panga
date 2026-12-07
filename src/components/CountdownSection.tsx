import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {FloralDivider, GoldenParticlesCanvas} from './OrnamentalMotifs';
import {WEDDING_META} from '../data/ceremonies';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: 'upcoming' | 'ongoing' | 'completed';
}

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const start = new Date(WEDDING_META.startDateIso).getTime();
  const end = new Date(WEDDING_META.endDateIso).getTime();

  if (now >= start && now <= end) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, phase: 'ongoing'};
  }
  if (now > end) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, phase: 'completed'};
  }

  const diff = Math.max(0, start - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {days, hours, minutes, seconds, phase: 'upcoming'};
}

function FlipDigitCard({value, label}: {value: number; label: string}) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-24 w-22 sm:h-28 sm:w-28 items-center justify-center overflow-hidden rounded-sm border border-[#D4A843]/80 bg-gradient-to-b from-[#7E001C] via-[#610014] to-[#46000D] shadow-[0_16px_34px_rgba(0,0,0,0.34)]">
        {/* Top half subtle sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F1D58A]/10 to-transparent"
        />
        {/* Horizontal flip-clock hinge seam + brass rivets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex items-center justify-between px-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A843]/80" />
          <span className="h-px flex-1 bg-[#D4A843]/35 mx-1" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A843]/80" />
        </div>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{rotateX: -85, opacity: 0, y: -10}}
            animate={{rotateX: 0, opacity: 1, y: 0}}
            exit={{rotateX: 85, opacity: 0, y: 10}}
            transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
            className="font-display text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-[#F1D58A]"
            style={{transformPerspective: 550}}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#F5EBDD]">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Compte à rebours avant les cérémonies"
      className="no-print burgundy-velvet-surface relative overflow-hidden py-14 sm:py-20 text-[#FFFCF5]"
    >
      <div
        aria-hidden="true"
        className="african-geometric-pattern pointer-events-none absolute inset-0 opacity-20"
      />
      <GoldenParticlesCanvas density={18} tone="champagne" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F1D58A] mb-2">
            Jeudi 17 Décembre 2026 · 15h00
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-wide text-[#FFFCF5] text-balance">
            Compte à rebours vers les célébrations
          </h2>

          <div className="my-6 max-w-xs mx-auto">
            <FloralDivider tone="light" />
          </div>

          {timeLeft.phase === 'upcoming' ? (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 max-w-2xl mx-auto">
              <FlipDigitCard value={timeLeft.days} label="Jours" />
              <FlipDigitCard value={timeLeft.hours} label="Heures" />
              <FlipDigitCard value={timeLeft.minutes} label="Minutes" />
              <FlipDigitCard value={timeLeft.seconds} label="Secondes" />
            </div>
          ) : timeLeft.phase === 'ongoing' ? (
            <div className="mx-auto mt-6 max-w-xl rounded-sm border border-[#F1D58A]/55 bg-[#5C0014]/75 px-6 py-8 shadow-xl">
              <p className="font-script text-3xl sm:text-4xl text-[#F1D58A] mb-2">
                Les festivités ont commencé
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#FFFCF5]">
                Les cérémonies de la Famille Panga sont en cours. Joyeuses célébrations à toutes et à tous !
              </p>
            </div>
          ) : (
            <div className="mx-auto mt-6 max-w-xl rounded-sm border border-[#F1D58A]/55 bg-[#5C0014]/75 px-6 py-8 shadow-xl">
              <p className="font-script text-3xl sm:text-4xl text-[#F1D58A] mb-2">
                Alhamdoulillah
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#FFFCF5]">
                Merci à tous nos proches d’avoir partagé ces précieux moments de joie et de Baraka.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
