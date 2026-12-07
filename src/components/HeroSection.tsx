import {useRef, useState} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {CalendarHeart, Camera, ChevronDown, RotateCcw, Upload, X} from 'lucide-react';
import {
  CornerOrnament,
  FloralDivider,
  GoldenParticlesCanvas,
  GoldenRingsIllustration,
  WaxSealCrest,
} from './OrnamentalMotifs';
import {HONORED_MARIES, WEDDING_META} from '../data/ceremonies';
import luxuryRingsIvorySilkImg from '../assets/images/luxury_rings_ivory_silk_1796631595736.jpg';

interface HeroSectionProps {
  heroCouplePhoto: string | null;
  onUploadHeroPhoto: (file: File) => void;
  onRemoveHeroPhoto: () => void;
  onReplayIntro: () => void;
}

export function HeroSection({
  heroCouplePhoto,
  onUploadHeroPhoto,
  onRemoveHeroPhoto,
  onReplayIntro,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const frameParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const handleFile = (file: File | undefined) => {
    if (file && file.type.startsWith('image/')) {
      onUploadHeroPhoto(file);
    }
  };

  const scrollToProgram = () => {
    document.getElementById('programme')?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="relative overflow-hidden ivory-noise-surface pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Parallax subtle African geometric backdrop + gold particles */}
      <motion.div
        style={{y: bgParallaxY}}
        className="african-geometric-pattern pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />
      <GoldenParticlesCanvas density={30} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left / Main Ceremonial Typography Column */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left justify-center"
          >
            <div className="mb-3 flex items-center gap-3">
              <GoldenRingsIllustration className="h-12 w-20 sm:h-14 sm:w-24" />
              <span className="font-script text-2xl sm:text-3xl text-[#A00024]">
                Unions bénies
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.05] tracking-tight text-[#2A0A12] text-balance">
              <span className="block text-xs sm:text-sm font-sans-body font-semibold tracking-[0.26em] uppercase text-[#8A6116] mb-3">
                Invitation Officielle · Famille Panga
              </span>
              <span className="gold-shimmer-text">{WEDDING_META.title}</span>
            </h1>

            <div className="my-6 w-full max-w-sm">
              <FloralDivider tone="gold" />
            </div>

            {/* Honored Names with subtle staggered luxury presentation */}
            <div className="space-y-2 mb-7">
              {HONORED_MARIES.map((person, index) => (
                <motion.div
                  key={person.id}
                  initial={{opacity: 0, x: -12}}
                  animate={{opacity: 1, x: 0}}
                  transition={{duration: 0.55, delay: 0.14 + index * 0.1}}
                  className="flex items-center justify-center lg:justify-start gap-3"
                >
                  <span className="hidden sm:inline-block text-xs text-[#D4A843]" aria-hidden="true">
                    ✦
                  </span>
                  <p className="font-display text-3xl sm:text-4xl font-semibold tracking-wide text-[#A00024]">
                    {person.fullName}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Official Dates strip */}
            <div className="mb-8 inline-flex items-center gap-3 border-y border-[#D4A843]/55 bg-[#F5EBDD]/65 px-5 py-3 text-sm sm:text-base font-medium tracking-[0.14em] uppercase text-[#2A0A12]">
              <CalendarHeart className="h-4 w-4 text-[#A00024] shrink-0" aria-hidden="true" />
              <span>{WEDDING_META.dateRangeLabel}</span>
            </div>

            {/* Primary CTA & subtle replay control */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={scrollToProgram}
                className="group relative overflow-hidden whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#A00024] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#FFFCF5] shadow-[0_12px_30px_rgba(160,0,36,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00024]"
              >
                <span className="relative z-10">Voir le programme</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F1D58A]/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
              </button>

              <button
                type="button"
                onClick={onReplayIntro}
                className="no-print inline-flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#7A1E32] hover:text-[#A00024] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Revoir l’introduction</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Layered Luxury Stationery & Dedicated Real Couple Photo Import Frame */}
          <motion.div
            style={{y: frameParallaxY}}
            initial={{opacity: 0, y: 26}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Background rotated parchment layer for haute-couture stationery depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rotate-[-2.2deg] rounded-sm border border-[#D4A843]/40 bg-[#F5EBDD]/80 shadow-md"
              />

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                className={`relative rounded-sm border bg-[#FFFCF5] p-4 sm:p-5 shadow-[0_22px_54px_rgba(42,10,18,0.12)] transition-colors ${
                  isDragging ? 'border-[#A00024] ring-2 ring-[#D4A843]' : 'border-[#D4A843]/65'
                }`}
              >
                <CornerOrnament position="tl" />
                <CornerOrnament position="tr" />
                <CornerOrnament position="bl" />
                <CornerOrnament position="br" />

                <WaxSealCrest className="no-print absolute -top-5 right-6 z-20 h-11 w-11" />

                {/* Inner Gold Photo Frame */}
                <div className="relative overflow-hidden rounded-sm border border-[#D4A843]/40 bg-[#F5EBDD]/50 aspect-[4/5]">
                  {heroCouplePhoto ? (
                    <>
                      <img
                        src={heroCouplePhoto}
                        alt="Photographie officielle des mariés de la Famille Panga"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div className="no-print absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#2A0A12]/85 via-[#2A0A12]/50 to-transparent p-4 pt-10">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-[#F1D58A]/60 bg-[#2A0A12]/75 px-3 py-2 text-xs font-medium text-[#FFFCF5] hover:bg-[#A00024] transition-colors"
                        >
                          <Camera className="h-3.5 w-3.5 text-[#F1D58A]" aria-hidden="true" />
                          <span>Changer la photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={onRemoveHeroPhoto}
                          aria-label="Retirer la photo importée"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#F1D58A]/50 bg-[#2A0A12]/75 text-[#FFFCF5] hover:bg-[#A00024] transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between">
                      <img
                        src={luxuryRingsIvorySilkImg}
                        alt="Alliances dorées sur soie ivoire et roses blanches"
                        referrerPolicy="no-referrer"
                        className="h-[58%] w-full object-cover"
                      />
                      <div className="flex flex-1 flex-col items-center justify-center bg-[#FFFCF5] px-5 py-4 text-center border-t border-[#D4A843]/40">
                        <p className="font-display text-xl font-semibold text-[#A00024]">
                          Cadre Officiel des Mariés
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E3A42] max-w-xs">
                          Glissez-déposez ou importez la véritable photographie des mariés depuis votre appareil.
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="no-print mt-3 inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#F5EBDD] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#A00024] transition-colors hover:bg-[#A00024] hover:text-[#FFFCF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Importer une photo</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      handleFile(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                    className="hidden"
                    aria-label="Importer la photographie officielle des mariés"
                  />
                </div>

                <p className="mt-3 text-center font-display text-sm italic text-[#6E4E1B]">
                  Ndeye Fatou Panga · Hachim Panga · Lamine Panga
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Cue */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.9, duration: 0.7}}
          className="no-print mt-12 flex flex-col items-center justify-center"
        >
          <a
            href="#programme"
            onClick={(e) => {
              e.preventDefault();
              scrollToProgram();
            }}
            className="group flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#8A6116] hover:text-[#A00024] transition-colors"
          >
            <span>Découvrir la suite</span>
            <motion.span
              animate={{y: [0, 4, 0]}}
              transition={{duration: 2, repeat: Infinity, ease: 'easeInOut'}}
            >
              <ChevronDown className="h-4 w-4 text-[#D4A843]" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
