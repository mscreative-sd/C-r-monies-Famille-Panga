import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Copy, MessageCircle, Printer, Share2, X} from 'lucide-react';
import {buildProgramTextSummary, buildWhatsAppShareUrl} from '../data/ceremonies';
import {CornerOrnament, FloralDivider} from './OrnamentalMotifs';

interface ShareActionsProps {
  isModalOpen: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

function ShareButtonsPanel({compact = false}: {compact?: boolean}) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedProgram, setCopiedProgram] = useState(false);

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappUrl = buildWhatsAppShareUrl(pageUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleShareProgram = async () => {
    const summaryText = buildProgramTextSummary(pageUrl);
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Programme des Cérémonies — Famille Panga',
          text: summaryText,
          url: pageUrl,
        });
        return;
      } catch {
        // User cancelled or Web Share blocked in iframe; fallback to copying full program text
      }
    }
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedProgram(true);
      window.setTimeout(() => setCopiedProgram(false), 2800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      className={`grid gap-3 ${
        compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      }`}
    >
      {/* WhatsApp Share */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D4A843] bg-[#A00024] px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFFCF5] transition-colors hover:bg-[#BE123C]"
      >
        <MessageCircle className="h-4 w-4 text-[#F1D58A]" aria-hidden="true" />
        <span>Partager sur WhatsApp</span>
      </a>

      {/* Copy Link */}
      <button
        type="button"
        onClick={() => void handleCopyLink()}
        className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D4A843]/70 bg-[#FFFCF5] px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#A00024] transition-colors hover:bg-[#F5EBDD]"
      >
        {copiedLink ? (
          <>
            <Check className="h-4 w-4 text-[#8A6116]" aria-hidden="true" />
            <span>Lien copié</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[#8A6116]" aria-hidden="true" />
            <span>Copier le lien</span>
          </>
        )}
      </button>

      {/* Share Program */}
      <button
        type="button"
        onClick={() => void handleShareProgram()}
        className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D4A843]/70 bg-[#FFFCF5] px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#A00024] transition-colors hover:bg-[#F5EBDD]"
      >
        {copiedProgram ? (
          <>
            <Check className="h-4 w-4 text-[#8A6116]" aria-hidden="true" />
            <span>Programme copié</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4 text-[#8A6116]" aria-hidden="true" />
            <span>Partager le programme</span>
          </>
        )}
      </button>

      {/* Print Program */}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border border-[#D4A843]/70 bg-[#FFFCF5] px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#A00024] transition-colors hover:bg-[#F5EBDD]"
      >
        <Printer className="h-4 w-4 text-[#8A6116]" aria-hidden="true" />
        <span>Imprimer le programme</span>
      </button>
    </div>
  );
}

export function ShareSection({onReplayIntro}: {onReplayIntro: () => void}) {
  return (
    <section className="no-print ivory-noise-surface border-t border-[#D4A843]/35 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#8A6116] mb-2">
          Partager avec vos proches
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A0A12] text-balance">
          Inviter la Famille & les Amis
        </h2>
        <div className="my-5 max-w-xs mx-auto">
          <FloralDivider tone="gold" />
        </div>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#4E222C] mb-8">
          Transmettez facilement ce programme officiel par WhatsApp, copiez le lien d’invitation ou imprimez la version papier.
        </p>

        <ShareButtonsPanel />

        <footer className="mt-14 border-t border-[#D4A843]/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E3A42]">
          <p className="font-display text-base text-[#A00024]">
            Programme des Cérémonies — Ndeye Fatou, Hachim & Lamine Panga
          </p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="underline underline-offset-4 hover:text-[#A00024] transition-colors"
          >
            Revoir l’introduction cinématographique
          </button>
        </footer>
      </div>
    </section>
  );
}

export function ShareModal({isModalOpen, onCloseModal}: Omit<ShareActionsProps, 'onOpenModal'>) {
  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          onClick={onCloseModal}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#180409]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Partager le programme des cérémonies"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 14}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-sm border border-[#D4A843] bg-[#FFFCF5] p-6 sm:p-8 shadow-2xl"
          >
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            <button
              type="button"
              onClick={onCloseModal}
              aria-label="Fermer la fenêtre de partage"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#7A1E32] hover:bg-[#F5EBDD] hover:text-[#A00024]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8A6116] mb-1">
                Famille Panga
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#A00024]">
                Partager le Programme
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4E222C]">
                Du 17 au 21 décembre 2026 · Ndeye Fatou, Hachim et Lamine Panga
              </p>
            </div>

            <ShareButtonsPanel compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
