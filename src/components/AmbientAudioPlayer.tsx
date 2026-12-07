import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Music, Pause, Play, Upload, Volume2, VolumeX} from 'lucide-react';
import {WEDDING_META} from '../data/ceremonies';

/**
 * Generates a gentle, warm West-African kora/harp-inspired ambient pentatonic melody
 * using Web Audio API when no external MP3 file is provided, guaranteeing zero broken audio.
 */
function createSynthesizedAmbientEngine() {
  const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.25;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1400;

  filter.connect(masterGain);
  masterGain.connect(ctx.destination);

  // Warm D major pentatonic frequencies (D4, E4, F#4, A4, B4, D5, E5, F#5)
  const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];
  const pattern = [0, 2, 3, 5, 3, 4, 2, 1, 0, 3, 5, 7, 5, 4, 3, 2];
  let step = 0;
  let timerId: number | null = null;

  const pluckNote = (freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.24, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);

    osc.connect(noteGain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(filter);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + 2.3);
    oscHarmonic.stop(now + 2.3);
  };

  return {
    start(volume: number) {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      masterGain.gain.setTargetAtTime(volume * 0.45, ctx.currentTime, 0.08);
      if (timerId !== null) return;
      pluckNote(scale[pattern[step % pattern.length]]);
      step += 1;
      timerId = window.setInterval(() => {
        pluckNote(scale[pattern[step % pattern.length]]);
        step += 1;
      }, 680);
    },
    pause() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      if (ctx.state === 'running') {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.1);
      }
    },
    setVolume(volume: number) {
      masterGain.gain.setTargetAtTime(volume * 0.45, ctx.currentTime, 0.05);
    },
    destroy() {
      if (timerId !== null) window.clearInterval(timerId);
      void ctx.close();
    },
  };
}

export function AmbientAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [expanded, setExpanded] = useState(false);
  const [customSrc, setCustomSrc] = useState<string | null>(WEDDING_META.customAudioUrl);
  const [trackName, setTrackName] = useState<string>('Mélodie d’ambiance');

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<ReturnType<typeof createSynthesizedAmbientEngine> | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      synthRef.current?.destroy();
      synthRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = volume;
    }
    if (synthRef.current) {
      synthRef.current.setVolume(volume);
    }
  }, [volume]);

  const togglePlay = async () => {
    if (customSrc && audioElRef.current) {
      if (isPlaying) {
        audioElRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          audioElRef.current.volume = volume;
          await audioElRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    if (!synthRef.current) {
      synthRef.current = createSynthesizedAmbientEngine();
    }

    if (isPlaying) {
      synthRef.current.pause();
      setIsPlaying(false);
    } else {
      synthRef.current.start(volume);
      setIsPlaying(true);
    }
  };

  const handleLoadAudioFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    synthRef.current?.pause();
    if (customSrc && customSrc.startsWith('blob:')) {
      URL.revokeObjectURL(customSrc);
    }
    const blobUrl = URL.createObjectURL(file);
    setCustomSrc(blobUrl);
    setTrackName(file.name.replace(/\.[^.]+$/, ''));
    setIsPlaying(false);
    e.target.value = '';
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
      {customSrc && (
        <audio
          ref={audioElRef}
          src={customSrc}
          loop
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{opacity: 0, y: 10, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 10, scale: 0.96}}
            transition={{duration: 0.2}}
            className="w-64 rounded-sm border border-[#D4A843]/70 bg-[#FFFCF5]/95 p-4 shadow-[0_14px_36px_rgba(42,10,18,0.18)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A6116]">
                  Musique d’ambiance
                </p>
                <p className="truncate text-xs font-medium text-[#2A0A12]">{trackName}</p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Importer votre propre fichier audio"
                aria-label="Importer un fichier audio"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D4A843]/50 bg-[#F5EBDD] text-[#A00024] hover:bg-[#A00024] hover:text-[#FFFCF5] transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setVolume((v) => (v > 0 ? 0 : 0.55))}
                aria-label={volume === 0 ? 'Réactiver le son' : 'Couper le son'}
                className="text-[#A00024]"
              >
                {volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume de la musique d’ambiance"
                className="h-1.5 flex-1 cursor-pointer accent-[#A00024]"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleLoadAudioFile}
              className="hidden"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Control Dock */}
      <div className="flex items-center gap-1.5 rounded-sm border border-[#D4A843]/75 bg-[#2A0A12]/92 p-1.5 text-[#FFFCF5] shadow-[0_10px_28px_rgba(42,10,18,0.28)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? 'Mettre la musique en pause' : 'Écouter la musique d’ambiance'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#A00024] text-[#F1D58A] transition-colors hover:bg-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D58A]"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>

        {/* Animated Equalizer Bars */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Options du lecteur audio"
          className="flex h-10 items-center gap-2 px-2.5 text-xs font-medium tracking-wider uppercase text-[#F5EBDD] hover:text-[#F1D58A] transition-colors"
        >
          <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {[0.6, 1, 0.75, 0.9].map((heightRatio, idx) => (
              <motion.span
                key={idx}
                animate={
                  isPlaying
                    ? {scaleY: [0.35, heightRatio, 0.4]}
                    : {scaleY: 0.35}
                }
                transition={
                  isPlaying
                    ? {
                        duration: 0.7 + idx * 0.12,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                      }
                    : {duration: 0.2}
                }
                style={{originY: 1}}
                className="w-0.5 h-full rounded-full bg-[#F1D58A]"
              />
            ))}
          </span>
          <Music className="h-3.5 w-3.5 text-[#D4A843]" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">
            {isPlaying ? 'En lecture' : 'Musique'}
          </span>
        </button>
      </div>
    </div>
  );
}
