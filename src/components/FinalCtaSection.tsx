import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Phone, Compass } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { CinematicTitle } from './motion/CinematicTitle';
import { MagneticButton } from './motion/MagneticButton';
import { ArchitecturalDivider } from './motion/ArchitecturalSvg';
import { MOTION_EASINGS } from '../motion/tokens';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenBooking }) => {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Image starts in a framed box and expands to full screen as the user scrolls
  const frameClip = useTransform(
    scrollYProgress,
    [0.1, 0.45],
    ['inset(6% 8% 6% 8% round 24px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const imageScale = useTransform(scrollYProgress, [0.1, 0.7], [1.15, 1.02]);
  const contentY = useTransform(scrollYProgress, [0.1, 0.7], ['10%', '-8%']);

  return (
    <section
      ref={containerRef}
      id="final-cta"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#121416] text-[#FAF8F5] py-24 sm:py-32"
    >
      {/* Expanding Full-bleed Camera Frame */}
      <motion.div
        style={{ clipPath: frameClip }}
        className="absolute inset-0 z-0 will-change-transform overflow-hidden"
      >
        <motion.img
          style={{ scale: imageScale }}
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2560&q=90"
          alt="Maison Éléa au crépuscule lagunaire"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered Velvet Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121416] via-[#121416]/70 to-[#121416]/60" />
        <div className="absolute inset-0 bg-black/25" />
      </motion.div>

      {/* Central Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8"
      >
        <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#DFCEB6] border border-white/20 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Séjour Sur-Mesure • Abidjan</span>
        </div>

        <CinematicTitle
          title="Votre prochaine escapade commence ici."
          italicWords={['commence', 'ici.']}
          align="center"
          as="h2"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white"
        />

        <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg text-white/80 leading-relaxed font-light text-balance">
          Réservez votre séjour et découvrez une nouvelle manière de vivre l’hospitalité 5 étoiles
          au bord de la lagune Ébrié.
        </p>

        {/* Magnetic Focus CTA Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton
            id="final-cta-reserve-btn"
            onClick={onOpenBooking}
            variant="gold"
            cursorText="RÉSERVER"
            className="w-full sm:w-auto px-10 py-4 text-xs font-semibold shadow-[0_10px_35px_rgba(197,168,128,0.35)]"
          >
            <span>Réserver maintenant</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </MagneticButton>

          <MagneticButton
            onClick={() => {
              window.location.href = `tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`;
            }}
            variant="outline"
            className="w-full sm:w-auto px-8 py-4 text-white border-white/30 hover:border-white hover:bg-white/10"
          >
            <Phone className="w-3.5 h-3.5 mr-1 text-[#C5A880]" />
            <span>Contacter la conciergerie</span>
          </MagneticButton>
        </div>

        <div className="pt-6">
          <ArchitecturalDivider delay={0.3} />
        </div>
      </motion.div>
    </section>
  );
};
