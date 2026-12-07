import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  CornerOrnament,
  FloralDivider,
  GoldenHeartDrawing,
  GoldenParticlesCanvas,
  GoldenRingsIllustration,
  WaxSealCrest,
} from './OrnamentalMotifs';
import {setSkipIntroPreference} from '../utils/photoStorage';

interface IntroCurtainProps {
  visible: boolean;
  onEnter: () => void;
}

const TITLE_WORDS = ['Programme', 'des', 'Cérémonies'];
const HONORED_NAMES = ['Ndeye Fatou Panga', 'Hachim Panga', 'Lamine Panga'];

export function IntroCurtain({visible, onEnter}: IntroCurtainProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleEnter = () => {
    if (dontShowAgain) {
      setSkipIntroPreference(true);
    }
    onEnter();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{opacity: 1}}
          exit={{
            opacity: 0,
            transition: {duration: 0.9, ease: [0.16, 1, 0.3, 1]},
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-transparent px-4 py-8 text-center"
          role="dialog"
          aria-modal="true"
          aria-label="Introduction du Programme des Cérémonies"
        >
          {/* Left & Right Cinematographic Split Curtain Panels */}
          <motion.div
            initial={{x: '0%'}}
            exit={{
              x: '-100%',
              transition: {duration: 0.85, ease: [0.77, 0, 0.175, 1]},
            }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#D4A843]/40 bg-[#FFFCF5] shadow-[16px_0_40px_rgba(42,10,18,0.08)]"
          >
            <div className="african-geometric-pattern h-full w-full opacity-55" />
          </motion.div>

          <motion.div
            initial={{x: '0%'}}
            exit={{
              x: '100%',
              transition: {duration: 0.85, ease: [0.77, 0, 0.175, 1]},
            }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#D4A843]/40 bg-[#FFFCF5] shadow-[-16px_0_40px_rgba(42,10,18,0.08)]"
          >
            <div className="african-geometric-pattern h-full w-full opacity-55" />
          </motion.div>

          {/* Warm Central Candlelight Aura & Particles */}
          <motion.div
            exit={{opacity: 0, transition: {duration: 0.45}}}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(241,213,138,0.22)_0%,transparent_58%)]" />
            <GoldenParticlesCanvas density={46} />
            <div className="fixed inset-3 sm:inset-6 border border-[#D4A843]/45">
              <CornerOrnament position="tl" />
              <CornerOrnament position="tr" />
              <CornerOrnament position="bl" />
              <CornerOrnament position="br" />
            </div>
          </motion.div>

          {/* Quick skip button */}
          <motion.div
            exit={{opacity: 0, transition: {duration: 0.25}}}
            className="absolute top-6 right-6 z-20 sm:top-9 sm:right-10"
          >
            <button
              type="button"
              onClick={handleEnter}
              className="whitespace-nowrap px-3 py-2 text-xs font-medium tracking-wider uppercase text-[#7A1E32] hover:text-[#A00024] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
            >
              Passer
            </button>
          </motion.div>

          {/* Central Choreographed Content */}
          <motion.div
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: {duration: 0.45, ease: [0.16, 1, 0.3, 1]},
            }}
            className="relative z-10 flex max-w-2xl flex-col items-center px-4 overflow-y-auto max-h-full py-4"
          >
            {/* Wax seal & Interlocking golden wedding rings */}
            <motion.div
              initial={{opacity: 0, scale: 0.84}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="relative mb-1 flex flex-col items-center"
            >
              <GoldenRingsIllustration className="w-36 h-22 sm:w-44 sm:h-28" animateDraw />
            </motion.div>

            {/* Golden heart drawing */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.5, delay: 0.45}}
              className="mb-3"
            >
              <GoldenHeartDrawing className="w-11 h-11 sm:w-12 sm:h-12" animated delay={0.7} />
            </motion.div>

            <motion.p
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.95}}
              className="font-script text-2xl sm:text-3xl text-[#A00024] mb-1.5"
            >
              Avec la bénédiction d’Allah
            </motion.p>

            {/* Title reveal */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#2A0A12] leading-tight">
              {TITLE_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.7,
                    delay: 1.1 + idx * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block mr-2.5 last:mr-0 gold-shimmer-text"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.div
              initial={{opacity: 0, scaleX: 0.3}}
              animate={{opacity: 1, scaleX: 1}}
              transition={{duration: 0.8, delay: 1.55}}
              className="w-full max-w-xs my-4 sm:my-5"
            >
              <FloralDivider tone="gold" />
            </motion.div>

            {/* Progressive reveal of names */}
            <div className="flex flex-col items-center gap-1.5 mb-4">
              {HONORED_NAMES.map((name, idx) => (
                <motion.p
                  key={name}
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.65,
                    delay: 1.7 + idx * 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#A00024]"
                >
                  {name}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.6, delay: 2.3}}
              className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#6E4E1B] mb-7"
            >
              Du 17 au 21 décembre 2026
            </motion.p>

            {/* Enter button with wax seal accent */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 2.45, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex items-center gap-3">
                <WaxSealCrest className="hidden sm:flex h-11 w-11 shrink-0" />
                <button
                  type="button"
                  onClick={handleEnter}
                  className="group relative overflow-hidden whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#A00024] px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#FFFCF5] shadow-[0_14px_36px_rgba(160,0,36,0.28)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#BE123C] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00024]"
                >
                  <span className="relative z-10">Découvrir le programme</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F1D58A]/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                </button>
                <WaxSealCrest className="hidden sm:flex h-11 w-11 shrink-0" />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#5E3A42] select-none py-1">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D4A843] accent-[#A00024]"
                />
                <span>Ne plus afficher l’introduction</span>
              </label>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
