import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, ChevronDown, Sparkles, Compass } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { MagneticButton } from './motion/MagneticButton';
import { MOTION_EASINGS } from '../motion/tokens';

interface HeroProps {
  onOpenBooking: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExplore }) => {
  const containerRef = useRef<HTMLElement>(null);

  // Parallax and camera movement on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Subtle Mouse 3D Inertia Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 220 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 20);
    mouseY.set(y * 20);
  };

  const titleWords = ['MAISON', 'ÉLÉA'];

  return (
    <section
      ref={containerRef}
      id="hero-section"
      onMouseMove={handleMouseMove}
      className="relative w-full h-[98vh] min-h-[700px] max-h-[1200px] flex items-center justify-center overflow-hidden bg-[#121416]"
    >
      {/* Parallax Background Layer with Slow Camera Movement */}
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          x: smoothMouseX,
        }}
        className="absolute inset-0 z-0 origin-center will-change-transform"
      >
        <motion.img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2560&q=90"
          alt="Maison Éléa - Retraite Hôtelière 5 Étoiles à Abidjan"
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1.2, filter: 'blur(10px)' }}
          animate={{ scale: 1.08, filter: 'blur(0px)' }}
          transition={{ duration: 2.4, ease: MOTION_EASINGS.luxury }}
        />
        {/* Layered Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121416] via-black/50 to-black/45" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Layer 1: Architectural Framing Lines */}
      <motion.div
        style={{ scale: frameScale }}
        className="absolute inset-4 sm:inset-8 md:inset-10 border border-white/10 pointer-events-none z-10 hidden sm:block"
      >
        {/* Four Corner Accents */}
        <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-[#C5A880]" />
        <div className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t border-r border-[#C5A880]" />
        <div className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b border-l border-[#C5A880]" />
        <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-[#C5A880]" />
      </motion.div>

      {/* Layer 2: Floating Architectural Coordinates & Metadata */}
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: MOTION_EASINGS.luxury }}
        className="absolute top-28 left-8 sm:left-14 hidden lg:flex items-center space-x-3 text-white/55 text-[10px] uppercase tracking-[0.3em] font-mono z-20"
      >
        <Compass className="w-3.5 h-3.5 text-[#C5A880]" />
        <span>5°19&apos;32&quot; N • 3°59&apos;44&quot; W</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: MOTION_EASINGS.luxury }}
        className="absolute top-28 right-8 sm:right-14 hidden lg:flex items-center space-x-3 text-white/55 text-[10px] uppercase tracking-[0.3em] z-20"
      >
        <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-ping" />
        <span className="font-sans">Cocody, Bord de Lagune</span>
      </motion.div>

      {/* Layer 3: Central Cinematic Composition */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center pt-8 sm:pt-14"
      >
        {/* Kicker Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.2, ease: MOTION_EASINGS.luxury }}
          className="inline-flex items-center space-x-2 border border-white/20 px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-md mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#DFCEB6] font-medium">
            Hôtel 5 Étoiles d’Exception • Abidjan
          </span>
        </motion.div>

        {/* Monumental Split-Text Title */}
        <h1
          id="hero-main-title"
          className="font-serif font-light text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.08em] sm:tracking-[0.14em] uppercase text-white leading-[0.95] mb-5 overflow-hidden flex items-center justify-center gap-4 sm:gap-8 select-none"
        >
          {titleWords.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden py-2">
              <motion.span
                initial={{ y: '110%', opacity: 0, rotate: 1.5 }}
                animate={{ y: '0%', opacity: 1, rotate: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.35 + idx * 0.15,
                  ease: MOTION_EASINGS.luxury,
                }}
                className="inline-block drop-shadow-2xl"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Signature Tagline */}
        <div className="overflow-hidden mb-5">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.75, ease: MOTION_EASINGS.luxury }}
            className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#DFCEB6] font-light tracking-wide"
          >
            {HOTEL_INFO.tagline}
          </motion.p>
        </div>

        {/* Narrative Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: MOTION_EASINGS.luxury }}
          className="max-w-xl text-xs sm:text-sm md:text-base text-white/80 font-light leading-relaxed mb-10 text-balance"
        >
          {HOTEL_INFO.heroText}
        </motion.p>

        {/* Layer 4: Magnetic Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: MOTION_EASINGS.luxury }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <MagneticButton
            id="hero-booking-cta"
            onClick={onOpenBooking}
            variant="gold"
            cursorText="RÉSERVER"
            className="w-full sm:w-auto px-8 py-4"
          >
            <span>Réserver votre séjour</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </MagneticButton>

          <MagneticButton
            id="hero-explore-btn"
            onClick={onExplore}
            variant="outline"
            className="w-full sm:w-auto px-7 py-4 text-white border-white/30 hover:border-white hover:bg-white/10"
          >
            <span>Explorer l’hôtel</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Layer 5: Living Scroll Indicator */}
      <motion.button
        type="button"
        onClick={onExplore}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease: MOTION_EASINGS.luxury }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-white/60 hover:text-white transition-colors cursor-pointer z-20 group"
        aria-label="Faire défiler pour découvrir"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-medium text-[#C5A880]">
          Découvrir
        </span>
        <div className="w-4 h-8 rounded-full border border-white/30 flex items-start justify-center p-1 group-hover:border-[#C5A880] transition-colors">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-[#C5A880]"
          />
        </div>
      </motion.button>
    </section>
  );
};
