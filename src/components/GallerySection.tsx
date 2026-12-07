import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, ImagePlus, Trash2, X} from 'lucide-react';
import type {GalleryPhoto} from '../data/ceremonies';
import {CornerOrnament, FloralDivider} from './OrnamentalMotifs';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onAddPhotos: (files: FileList) => void;
  onDeleteUserPhoto: (id: string) => void;
}

export function GallerySection({
  photos,
  onAddPhotos,
  onDeleteUserPhoto,
}: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length]);

  const handleDelete = (id: string, index: number) => {
    if (selectedIndex === index) {
      setSelectedIndex(null);
    } else if (selectedIndex !== null && selectedIndex > index) {
      setSelectedIndex(selectedIndex - 1);
    }
    onDeleteUserPhoto(id);
  };

  return (
    <section id="galerie" className="relative bg-[#F5EBDD]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.7}}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6116] mb-2">
            Souvenirs & Préparatifs
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2A0A12] text-balance">
            Galerie Photographique
          </h2>
          <div className="my-5 max-w-xs mx-auto">
            <FloralDivider tone="gold" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4E222C] mb-6">
            Ajoutez et partagez les véritables photographies des mariés et des moments précieux des cérémonies.
          </p>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="no-print inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#A00024] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#FFFCF5] shadow-sm transition-colors hover:bg-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
          >
            <ImagePlus className="h-4 w-4 text-[#F1D58A]" aria-hidden="true" />
            <span>Ajouter des photos</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onAddPhotos(e.target.files);
              }
              e.target.value = '';
            }}
            className="hidden"
            aria-label="Ajouter plusieurs photographies à la galerie"
          />
        </motion.div>

        {/* Gold-Framed Photo Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.55, delay: Math.min(index * 0.08, 0.32)}}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-[#D4A843]/55 bg-[#FFFCF5] p-3 shadow-[0_12px_30px_rgba(42,10,18,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#D4A843]/30 bg-[#F5EBDD]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Agrandir ${photo.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-[#2A0A12]/0 opacity-0 transition-all duration-300 group-hover:bg-[#2A0A12]/35 group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <span className="inline-flex items-center gap-2 rounded-sm border border-[#F1D58A]/70 bg-[#2A0A12]/80 px-3.5 py-2 text-xs font-medium tracking-wider uppercase text-[#FFFCF5]">
                    <Expand className="h-3.5 w-3.5 text-[#F1D58A]" aria-hidden="true" />
                    <span>Agrandir</span>
                  </span>
                </button>

                {photo.isUserUploaded && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(photo.id, index);
                    }}
                    aria-label={`Supprimer ${photo.title}`}
                    className="no-print absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#F1D58A]/50 bg-[#2A0A12]/75 text-[#FFFCF5] hover:bg-[#A00024] transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <figcaption className="px-2 pt-3 pb-1">
                <p className="font-display text-xl font-semibold text-[#A00024] truncate">
                  {photo.title}
                </p>
                <p className="mt-0.5 text-xs text-[#5E3A42] line-clamp-2">{photo.caption}</p>
              </figcaption>
            </motion.figure>
          ))}

          {/* Interactive Drag & Drop Invite Slot */}
          <motion.button
            type="button"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.55, delay: 0.16}}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                onAddPhotos(e.dataTransfer.files);
              }
            }}
            className={`no-print relative flex min-h-[260px] flex-col items-center justify-center rounded-sm border border-dashed p-6 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024] ${
              isDragging
                ? 'border-[#A00024] bg-[#F5EBDD] ring-2 ring-[#D4A843]'
                : 'border-[#D4A843] bg-[#FFFCF5]/80 hover:bg-[#FFFCF5]'
            }`}
          >
            <CornerOrnament position="tl" />
            <CornerOrnament position="br" />
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A843]/60 bg-[#F5EBDD] text-[#A00024]">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl font-semibold text-[#A00024]">
              Importer vos photographies
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#5E3A42]">
              Glissez-déposez ou sélectionnez une ou plusieurs photos des mariés et des cérémonies.
            </p>
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Lightbox with Filmstrip */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#180409]/94 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#F1D58A] tabular-nums">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fermer la galerie plein écran"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4A843]/50 bg-[#2A0A12]/80 text-[#FFFCF5] hover:bg-[#A00024]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
                  }}
                  aria-label="Photo précédente"
                  className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4A843]/50 bg-[#2A0A12]/80 text-[#FFFCF5] hover:bg-[#A00024]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex + 1) % photos.length);
                  }}
                  aria-label="Photo suivante"
                  className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4A843]/50 bg-[#2A0A12]/80 text-[#FFFCF5] hover:bg-[#A00024]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={selectedPhoto.id}
              initial={{scale: 0.94, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.94, opacity: 0}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[76vh] max-w-4xl overflow-hidden rounded-sm border border-[#D4A843]/75 bg-[#FFFCF5] p-2 sm:p-3 shadow-2xl"
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto max-w-full object-contain mx-auto"
              />
              <div className="px-3 py-3 text-center">
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#A00024]">
                  {selectedPhoto.title}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#4E222C]">
                  {selectedPhoto.caption}
                </p>
              </div>
            </motion.div>

            {/* Filmstrip thumbnails */}
            {photos.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1"
              >
                {photos.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Voir ${thumb.title}`}
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-sm border transition-all ${
                      idx === selectedIndex
                        ? 'border-[#F1D58A] ring-2 ring-[#F1D58A]/70 opacity-100'
                        : 'border-[#D4A843]/40 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
