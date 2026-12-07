import {useEffect, useRef} from 'react';
import {motion} from 'motion/react';

interface GoldenRingsProps {
  className?: string;
  animateDraw?: boolean;
}

export function GoldenRingsIllustration({className = 'w-44 h-28', animateDraw = false}: GoldenRingsProps) {
  return (
    <svg
      viewBox="0 0 220 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ringGoldMain" x1="0" y1="0" x2="220" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9C7220" />
          <stop offset="30%" stopColor="#D4A843" />
          <stop offset="55%" stopColor="#FFF0B8" />
          <stop offset="80%" stopColor="#D4A843" />
          <stop offset="100%" stopColor="#8A6116" />
        </linearGradient>
        <linearGradient id="ringGoldHighlight" x1="20" y1="15" x2="180" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#D4A843" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F1D58A" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Left ring */}
      <motion.circle
        cx="84"
        cy="66"
        r="40"
        stroke="url(#ringGoldMain)"
        strokeWidth="7.5"
        initial={animateDraw ? {pathLength: 0, opacity: 0} : undefined}
        animate={animateDraw ? {pathLength: 1, opacity: 1} : undefined}
        transition={{duration: 1.25, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.circle
        cx="84"
        cy="66"
        r="34"
        stroke="url(#ringGoldHighlight)"
        strokeWidth="1.2"
        initial={animateDraw ? {pathLength: 0, opacity: 0} : undefined}
        animate={animateDraw ? {pathLength: 1, opacity: 0.9} : undefined}
        transition={{duration: 1.35, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Right ring */}
      <motion.circle
        cx="136"
        cy="66"
        r="40"
        stroke="url(#ringGoldMain)"
        strokeWidth="7.5"
        initial={animateDraw ? {pathLength: 0, opacity: 0} : undefined}
        animate={animateDraw ? {pathLength: 1, opacity: 1} : undefined}
        transition={{duration: 1.25, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
      />
      <motion.circle
        cx="136"
        cy="66"
        r="34"
        stroke="url(#ringGoldHighlight)"
        strokeWidth="1.2"
        initial={animateDraw ? {pathLength: 0, opacity: 0} : undefined}
        animate={animateDraw ? {pathLength: 1, opacity: 0.9} : undefined}
        transition={{duration: 1.35, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
      />

      {/* Diamond accent on upper intersection */}
      <motion.path
        d="M110 20L117 28L110 36L103 28L110 20Z"
        fill="url(#ringGoldHighlight)"
        stroke="#A00024"
        strokeWidth="0.9"
        initial={animateDraw ? {scale: 0, opacity: 0} : undefined}
        animate={animateDraw ? {scale: 1, opacity: 1} : undefined}
        transition={{duration: 0.6, delay: 0.85}}
      />
    </svg>
  );
}

export function GoldenHeartDrawing({
  className = 'w-14 h-14',
  animated = true,
  delay = 0.6,
}: {
  className?: string;
  animated?: boolean;
  delay?: number;
}) {
  const heartPath =
    'M50 84 C50 84 14 60 14 34 C14 21 24 12 36 12 C43 12 48 16 50 21 C52 16 57 12 64 12 C76 12 86 21 86 34 C86 60 50 84 50 84 Z';

  return (
    <svg viewBox="0 0 100 96" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="heartGoldGrad" x1="14" y1="12" x2="86" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9C7220" />
          <stop offset="45%" stopColor="#D4A843" />
          <stop offset="70%" stopColor="#F1D58A" />
          <stop offset="100%" stopColor="#A5771E" />
        </linearGradient>
      </defs>
      <motion.path
        d={heartPath}
        stroke="url(#heartGoldGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(212, 168, 67, 0.1)"
        initial={animated ? {pathLength: 0, opacity: 0} : undefined}
        animate={animated ? {pathLength: 1, opacity: 1} : undefined}
        transition={{duration: 1.4, delay, ease: [0.16, 1, 0.3, 1]}}
      />
    </svg>
  );
}

export function FloralDivider({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'light';
  className?: string;
}) {
  const strokeColor = tone === 'light' ? '#F1D58A' : '#D4A843';
  const accentColor = tone === 'light' ? '#FFFCF5' : '#A00024';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 max-w-[120px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor})`,
        }}
      />
      <svg width="84" height="26" viewBox="0 0 84 26" fill="none">
        <path
          d="M6 13 C16 13, 21 5, 31 13 C21 21, 16 13, 6 13 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M78 13 C68 13, 63 5, 53 13 C63 21, 68 13, 78 13 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M42 3.5 L48.5 13 L42 22.5 L35.5 13 Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          fill={accentColor}
          fillOpacity="0.16"
        />
        <circle cx="42" cy="13" r="2.3" fill={strokeColor} />
      </svg>
      <span
        className="h-px flex-1 max-w-[120px]"
        style={{
          background: `linear-gradient(90deg, ${strokeColor}, transparent)`,
        }}
      />
    </div>
  );
}

export function SectionRibbonSeparator({variant = 'ivory-to-burgundy'}: {variant?: 'ivory-to-burgundy' | 'burgundy-to-ivory'}) {
  const isIvoryTop = variant === 'ivory-to-burgundy';
  return (
    <div
      aria-hidden="true"
      className={`no-print relative h-7 w-full overflow-hidden ${
        isIvoryTop ? 'bg-[#FFFCF5]' : 'bg-[#A00024]'
      }`}
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0,36 L0,18 Q360,0 720,18 T1440,18 L1440,36 Z"
          fill={isIvoryTop ? '#A00024' : '#FFFCF5'}
        />
        <path
          d="M0,18 Q360,0 720,18 T1440,18"
          fill="none"
          stroke="#D4A843"
          strokeWidth="1.4"
          strokeOpacity="0.7"
        />
      </svg>
    </div>
  );
}

export function CornerOrnament({position}: {position: 'tl' | 'tr' | 'bl' | 'br'}) {
  const rotations = {
    tl: 'rotate-0',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  };
  const placements = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    br: 'bottom-3 right-3',
    bl: 'bottom-3 left-3',
  };

  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className={`pointer-events-none absolute w-9 h-9 ${placements[position]} ${rotations[position]}`}
      aria-hidden="true"
    >
      <path d="M2 46V9C2 5.134 5.134 2 9 2H46" stroke="#D4A843" strokeWidth="1.5" />
      <path d="M8 34V13C8 10.239 10.239 8 13 8H34" stroke="#D4A843" strokeWidth="0.9" strokeOpacity="0.7" />
      <path d="M15 2L19 6L15 10L11 6L15 2Z" fill="#D4A843" fillOpacity="0.75" />
      <circle cx="8" cy="8" r="1.6" fill="#F1D58A" />
    </svg>
  );
}

export function WaxSealCrest({className = 'w-14 h-14'}: {className?: string}) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center rounded-full border border-[#F1D58A]/70 bg-gradient-to-br from-[#BE123C] via-[#A00024] to-[#6E0018] shadow-[0_8px_20px_rgba(160,0,36,0.35)] ${className}`}
    >
      <div className="flex h-[82%] w-[82%] items-center justify-center rounded-full border border-[#F1D58A]/60">
        <span className="font-script text-2xl text-[#F1D58A] leading-none pt-1">P</span>
      </div>
    </div>
  );
}

export function GoldenParticlesCanvas({
  density = 32,
  className = '',
  tone = 'gold',
}: {
  density?: number;
  className?: string;
  tone?: 'gold' | 'champagne';
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({length: density}, (_, idx) => ({
      x: Math.random() * (width || 800),
      y: Math.random() * (height || 600),
      r: Math.random() * 2.1 + 0.7,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.36 + 0.1),
      alpha: Math.random() * 0.52 + 0.22,
      pulse: Math.random() * Math.PI * 2,
      isSparkle: idx % 5 === 0,
    }));

    const rgb = tone === 'champagne' ? '241, 213, 138' : '212, 168, 67';

    const drawFrame = () => {
      if (document.hidden && !prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.pulse += 0.022;

          if (p.y < -12) p.y = height + 12;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const opacity = p.alpha * (0.62 + 0.38 * Math.sin(p.pulse));
        ctx.fillStyle = `rgba(${rgb}, ${opacity.toFixed(3)})`;

        if (p.isSparkle) {
          const s = p.r * 2.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s * 0.28, p.y - s * 0.28);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x + s * 0.28, p.y + s * 0.28);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s * 0.28, p.y + s * 0.28);
          ctx.lineTo(p.x - s, p.y);
          ctx.lineTo(p.x - s * 0.28, p.y - s * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [density, tone]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
