import {useRef, useState} from 'react';
import {motion} from 'motion/react';
import {Camera, Upload, X} from 'lucide-react';
import {HONORED_MARIES} from '../data/ceremonies';
import {CornerOrnament, FloralDivider, GoldenRingsIllustration} from './OrnamentalMotifs';

interface MariesSectionProps {
  portraits: Record<string, string>;
  onUploadPortrait: (slotId: string, file: File) => void;
  onRemovePortrait: (slotId: string) => void;
}

function CoupleCard({
  id,
  fullName,
  initials,
  index,
  photoUrl,
  onUpload,
  onRemove,
}: {
  id: string;
  fullName: string;
  initials: string;
  index: number;
  photoUrl?: string;
  onUpload: (slotId: string, file: File) => void;
  onRemove: (slotId: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | undefined) => {
    if (file && file.type.startsWith('image/')) {
      onUpload(id, file);
    }
  };

  return (
    <motion.article
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-60px'}}
      transition={{duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1]}}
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
      className={`group relative flex flex-col overflow-hidden rounded-sm border bg-[#FFFCF5] p-4 shadow-[0_14px_34px_rgba(42,10,18,0.07)] transition-all duration-300 hover:-translate-y-1 ${
        isDragging ? 'border-[#A00024] ring-2 ring-[#D4A843]' : 'border-[#D4A843]/55'
      }`}
    >
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#D4A843]/35 bg-[#F5EBDD]/70">
        {photoUrl ? (
          <>
            <img
              src={photoUrl}
              alt={`Portrait de ${fullName}`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="no-print absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#2A0A12]/85 via-[#2A0A12]/45 to-transparent p-3 pt-8">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#F1D58A]/60 bg-[#2A0A12]/75 px-3 py-1.5 text-xs font-medium text-[#FFFCF5] hover:bg-[#A00024] transition-colors"
              >
                <Camera className="h-3.5 w-3.5 text-[#F1D58A]" aria-hidden="true" />
                <span>Modifier</span>
              </button>
              <button
                type="button"
                onClick={() => onRemove(id)}
                aria-label={`Retirer le portrait de ${fullName}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#F1D58A]/50 bg-[#2A0A12]/75 text-[#FFFCF5] hover:bg-[#A00024] transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        ) : (
          <div className="african-geometric-pattern flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#D4A843] bg-[#FFFCF5] shadow-inner transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-3xl font-semibold tracking-wider text-[#A00024]">
                {initials}
              </span>
            </div>
            <GoldenRingsIllustration className="w-20 h-12 mb-3 opacity-85" />
            <p className="text-xs leading-relaxed text-[#5E3A42] max-w-[210px] mb-4">
              Glissez-déposez ou importez le portrait officiel
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="no-print inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#FFFCF5] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#A00024] transition-colors hover:bg-[#A00024] hover:text-[#FFFCF5]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Importer photo</span>
            </button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
          aria-label={`Importer la photo de ${fullName}`}
        />
      </div>

      <div className="pt-5 pb-2 text-center">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A6116]">
          À l’honneur
        </p>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#A00024]">
          {fullName}
        </h3>
      </div>
    </motion.article>
  );
}

export function MariesSection({
  portraits,
  onUploadPortrait,
  onRemovePortrait,
}: MariesSectionProps) {
  return (
    <section id="maries" className="relative bg-[#F5EBDD]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7}}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6116] mb-2">
            Famille Panga
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A0A12] text-balance">
            Les Mariés à l’Honneur
          </h2>
          <div className="my-5 max-w-xs mx-auto">
            <FloralDivider tone="gold" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4E222C]">
            Cinq journées de grâce, de traditions familiales et de partage pour célébrer ces unions précieuses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {HONORED_MARIES.map((person, index) => (
            <CoupleCard
              key={person.id}
              id={person.id}
              fullName={person.fullName}
              initials={person.initials}
              index={index}
              photoUrl={portraits[person.id]}
              onUpload={onUploadPortrait}
              onRemove={onRemovePortrait}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
