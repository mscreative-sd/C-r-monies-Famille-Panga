import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AmbientAudioPlayer} from './components/AmbientAudioPlayer';
import {BlessingSection} from './components/BlessingSection';
import {CountdownSection} from './components/CountdownSection';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {IntroCurtain} from './components/IntroCurtain';
import {MariesSection} from './components/MariesSection';
import {Navbar} from './components/Navbar';
import {SectionRibbonSeparator} from './components/OrnamentalMotifs';
import {ProgramTimelineSection} from './components/ProgramTimelineSection';
import {ShareModal, ShareSection} from './components/ShareModal';
import {INITIAL_GALLERY_ITEMS, type GalleryPhoto} from './data/ceremonies';
import {
  deleteGalleryPhoto,
  deletePortrait,
  getSkipIntroPreference,
  loadAllPortraits,
  loadUploadedGalleryPhotos,
  readFileAsDataUrl,
  saveGalleryPhoto,
  savePortrait,
  setSkipIntroPreference,
} from './utils/photoStorage';

const SECTION_IDS = ['accueil', 'maries', 'programme', 'galerie', 'benedictions'];

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !getSkipIntroPreference());
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const [portraits, setPortraits] = useState<Record<string, string>>({});
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(INITIAL_GALLERY_ITEMS);

  // Load persisted real photos imported by the family
  useEffect(() => {
    let active = true;
    void (async () => {
      const [loadedPortraits, uploadedPhotos] = await Promise.all([
        loadAllPortraits(),
        loadUploadedGalleryPhotos(),
      ]);
      if (!active) return;
      setPortraits(loadedPortraits);
      if (uploadedPhotos.length > 0) {
        setGalleryPhotos([...INITIAL_GALLERY_ITEMS, ...uploadedPhotos]);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Track visible section for active nav underline
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -55% 0px', threshold: 0.05}
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleUploadPortrait = async (slotId: string, file: File) => {
    if (!file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    setPortraits((prev) => ({...prev, [slotId]: dataUrl}));
    await savePortrait(slotId, dataUrl);
  };

  const handleRemovePortrait = async (slotId: string) => {
    setPortraits((prev) => {
      const next = {...prev};
      delete next[slotId];
      return next;
    });
    await deletePortrait(slotId);
  };

  const handleAddGalleryPhotos = async (files: FileList) => {
    const newPhotos: GalleryPhoto[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      const src = await readFileAsDataUrl(file);
      const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      const photo: GalleryPhoto = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src,
        title: cleanName || 'Souvenir des cérémonies',
        caption: 'Photographie importée — Célébrations Famille Panga',
        category: 'ceremony',
        isUserUploaded: true,
      };
      newPhotos.push(photo);
      await saveGalleryPhoto(photo);
    }
    if (newPhotos.length > 0) {
      setGalleryPhotos((prev) => [...prev, ...newPhotos]);
    }
  };

  const handleDeleteUserPhoto = async (photoId: string) => {
    setGalleryPhotos((prev) => prev.filter((item) => item.id !== photoId));
    await deleteGalleryPhoto(photoId);
  };

  const handleReplayIntro = () => {
    setSkipIntroPreference(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
    setShowIntro(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFCF5] text-[#2A0A12]">
        <IntroCurtain visible={showIntro} onEnter={() => setShowIntro(false)} />

        <Navbar
          activeSection={activeSection}
          onOpenShare={() => setShareModalOpen(true)}
        />

        <main>
          <HeroSection
            heroCouplePhoto={portraits['hero-couple'] ?? null}
            onUploadHeroPhoto={(file) => void handleUploadPortrait('hero-couple', file)}
            onRemoveHeroPhoto={() => void handleRemovePortrait('hero-couple')}
            onReplayIntro={handleReplayIntro}
          />

          <SectionRibbonSeparator variant="ivory-to-burgundy" />

          <CountdownSection />

          <SectionRibbonSeparator variant="burgundy-to-ivory" />

          <MariesSection
            portraits={portraits}
            onUploadPortrait={(slotId, file) => void handleUploadPortrait(slotId, file)}
            onRemovePortrait={(slotId) => void handleRemovePortrait(slotId)}
          />

          <ProgramTimelineSection />

          <GallerySection
            photos={galleryPhotos}
            onAddPhotos={(files) => void handleAddGalleryPhotos(files)}
            onDeleteUserPhoto={(id) => void handleDeleteUserPhoto(id)}
          />

          <SectionRibbonSeparator variant="ivory-to-burgundy" />

          <BlessingSection />

          <SectionRibbonSeparator variant="burgundy-to-ivory" />

          <ShareSection onReplayIntro={handleReplayIntro} />
        </main>

        <AmbientAudioPlayer />

        <ShareModal
          isModalOpen={shareModalOpen}
          onCloseModal={() => setShareModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
