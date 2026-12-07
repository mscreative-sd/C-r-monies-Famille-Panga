import {motion} from 'motion/react';
import {WEDDING_META} from '../data/ceremonies';
import {
  CornerOrnament,
  FloralDivider,
  GoldenHeartDrawing,
  GoldenParticlesCanvas,
  WaxSealCrest,
} from './OrnamentalMotifs';

export function BlessingSection() {
  return (
    <section
      id="benedictions"
      className="burgundy-velvet-surface relative overflow-hidden py-18 sm:py-26 text-[#FFFCF5]"
    >
      <div
        aria-hidden="true"
        className="african-geometric-pattern pointer-events-none absolute inset-0 opacity-22"
      />
      <GoldenParticlesCanvas density={24} tone="champagne" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 26}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-sm border border-[#D4A843]/80 bg-gradient-to-b from-[#7E001C]/92 to-[#520012]/95 p-3 sm:p-4 shadow-[0_26px_65px_rgba(0,0,0,0.34)]"
        >
          {/* Inner concentric filigree frame */}
          <div className="relative rounded-sm border border-[#F1D58A]/35 px-5 py-12 sm:px-14 sm:py-16 text-center">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            <div className="mx-auto mb-4 flex justify-center">
              <GoldenHeartDrawing className="h-14 w-14" animated delay={0.2} />
            </div>

            <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F1D58A] mb-3">
              Vœux & Bénédictions
            </p>

            <div className="my-4 max-w-xs mx-auto">
              <FloralDivider tone="light" />
            </div>

            <blockquote className="mx-auto mt-6 max-w-2xl space-y-5 font-display text-2xl sm:text-3xl md:text-[2.15rem] italic leading-relaxed text-[#FFFCF5] text-balance">
              <motion.p
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: 0.15}}
              >
                {WEDDING_META.blessingQuoteLine1}
              </motion.p>
              <motion.p
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: 0.35}}
                className="gold-shimmer-light not-italic font-semibold"
              >
                {WEDDING_META.blessingQuoteLine2}
              </motion.p>
            </blockquote>

            <div className="mt-9 flex flex-col items-center gap-3">
              <WaxSealCrest className="h-11 w-11" />
              <p className="font-script text-3xl sm:text-4xl text-[#F1D58A]">
                Famille Panga
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
