import {useState} from 'react';
import {AnimatePresence, motion, useScroll, useSpring} from 'motion/react';
import {Menu, Share2, X} from 'lucide-react';

interface NavbarProps {
  onOpenShare: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  {id: 'accueil', label: 'Accueil', href: '#accueil'},
  {id: 'maries', label: 'Les mariés', href: '#maries'},
  {id: 'programme', label: 'Programme', href: '#programme'},
  {id: 'galerie', label: 'Galerie', href: '#galerie'},
  {id: 'benedictions', label: 'Bénédictions', href: '#benedictions'},
];

export function Navbar({onOpenShare, activeSection}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#D4A843]/30 bg-[#FFFCF5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#accueil');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#A00024] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00024]"
        >
          Famille Panga
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00024] ${
                  isActive ? 'text-[#A00024]' : 'text-[#3B151D] hover:text-[#A00024]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4A843] via-[#A00024] to-[#D4A843] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenShare}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-[#D4A843]/70 bg-[#A00024] px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFFCF5] transition-colors hover:bg-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#F1D58A]" aria-hidden="true" />
            <span>Partager</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4A843]/50 text-[#A00024] transition-colors hover:bg-[#F5EBDD] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00024]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline golden reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{scaleX: smoothProgress, transformOrigin: '0% 50%'}}
        className="h-[2px] w-full bg-gradient-to-r from-[#D4A843] via-[#A00024] to-[#F1D58A]"
      />

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-[#D4A843]/30 bg-[#FFFCF5] px-6 py-5 shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Menu mobile">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{opacity: 0, x: -10}}
                  animate={{opacity: 1, x: 0}}
                  transition={{delay: idx * 0.04}}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#D4A843]/20 py-2.5 text-sm font-medium tracking-[0.12em] uppercase text-[#2A0A12] hover:text-[#A00024]"
                >
                  <span>{link.label}</span>
                  <span className="text-[#D4A843]" aria-hidden="true">
                    ✦
                  </span>
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenShare();
                }}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#D4A843] bg-[#A00024] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#FFFCF5]"
              >
                <Share2 className="h-4 w-4 text-[#F1D58A]" aria-hidden="true" />
                <span>Partager le programme</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
