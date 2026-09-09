import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Compass, ShieldCheck, Waves } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { CinematicTitle } from './motion/CinematicTitle';
import { MagneticButton } from './motion/MagneticButton';
import { ArchitecturalDivider, ArchitecturalEmblem } from './motion/ArchitecturalSvg';
import { MOTION_EASINGS } from '../motion/tokens';

interface IntroductionSectionProps {
  onDiscoverRooms: () => void;
  onDiscoverExperiences: () => void;
}

export const IntroductionSection: React.FC<IntroductionSectionProps> = ({
  onDiscoverRooms,
  onDiscoverExperiences,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  // Scroll storytelling progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Storytelling Transforms: Image begins framed, expands and scales, then shifts
  const imageScale = useTransform(scrollYProgress, [0.1, 0.45, 0.8], [0.88, 1.06, 1]);
  const imageClip = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    ['inset(8% 12% 8% 12% round 24px)', 'inset(0% 0% 0% 0% round 16px)']
  );
  const imageY = useTransform(scrollYProgress, [0.1, 0.8], ['8%', '-10%']);
  const secondaryY = useTransform(scrollYProgress, [0.1, 0.8], ['18%', '-22%']);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={containerRef}
      id="introduction"
      className="py-24 md:py-36 bg-[#FAF8F5] text-[#181B1E] relative overflow-hidden"
    >
      {/* Editorial Watermark */}
      <motion.div
        style={{ x: watermarkX }}
        className="absolute top-12 left-0 font-serif text-[15vw] text-[#E7DFD5]/25 whitespace-nowrap pointer-events-none select-none font-light"
      >
        SANCTUAIRE LAGUNAIRE
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header with Category & Monogram */}
        <div className="flex items-center justify-between border-b border-[#E7DFD5] pb-6 mb-16">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">01</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#70747A] font-medium">
              L’Identité & L’Esprit
            </span>
          </div>

          <span className="text-xs font-serif italic text-[#70747A] hidden sm:inline">
            Cocody Ambassades, Abidjan • Côte d’Ivoire
          </span>
        </div>

        {/* Narrative Expansion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          {/* Left Column: Split-Text & Storytelling */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
                BIENVENUE À {HOTEL_INFO.name}
              </span>

              <CinematicTitle
                title="Un lieu où le temps ralentit et l'eau apaise."
                italicWords={['ralentit', 'apaise.']}
                as="h2"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#181B1E]"
              />
            </div>

            <p className="text-sm md:text-base text-[#4A4D52] leading-relaxed font-light text-justify">
              Née du désir d’offrir une hospitalité d’une rare délicatesse en Afrique de l’Ouest,{' '}
              <strong className="font-medium text-[#181B1E]">Maison Éléa</strong> se dresse comme un
              sanctuaire architectural confidentiel au bord de la lagune Ébrié. Loin de l'agitation urbaine,
              notre maison d’hôtes 5 étoiles conjugue la pureté des lignes contemporaines avec la noblesse
              des matières ivoiriennes : bois d'iroko sculpté, pierre d'Assinie et textiles tissés à la main.
            </p>

            <p className="text-sm md:text-base text-[#4A4D52] leading-relaxed font-light">
              Ici, chaque instant est pensé pour suspendre la course du monde. Que vous savouriez un café
              grand cru à l'aube sur votre terrasse privée, plongiez dans la piscine miroir chauffée ou
              dégustiez la cuisine d'auteur de notre Chef exécutif, vous découvrirez l'art de vivre réinventé.
            </p>

            {/* Three Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#E7DFD5]">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-[#C5A880]">
                  <Waves className="w-4 h-4" />
                  <span className="font-serif italic text-sm text-[#181B1E]">Lagune Ébrié</span>
                </div>
                <p className="text-xs text-[#70747A] font-light">
                  Façade aquatique continue avec brise permanente
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-[#C5A880]">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-serif italic text-sm text-[#181B1E]">Artisanat d’Art</span>
                </div>
                <p className="text-xs text-[#70747A] font-light">
                  Matières sourcées et façonnées par des maîtres ivoiriens
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-[#C5A880]">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-serif italic text-sm text-[#181B1E]">Confidentialité</span>
                </div>
                <p className="text-xs text-[#70747A] font-light">
                  Accès privé sécurisé et conciergerie 24/7 dédiée
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <MagneticButton
                onClick={onDiscoverRooms}
                variant="dark"
                cursorText="DÉCOUVRIR"
                className="px-6 py-3.5"
              >
                <span>Découvrir nos suites</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={onDiscoverExperiences}
                variant="outline"
                className="px-6 py-3.5"
              >
                <span>Les expériences</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Dynamic Expanding Visual Camera Canvas */}
          <div className="lg:col-span-6 relative">
            {/* Master Expanding Image Frame */}
            <motion.div
              style={{
                scale: imageScale,
                clipPath: imageClip,
                y: imageY,
              }}
              className="relative w-full h-[420px] sm:h-[500px] md:h-[560px] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] bg-[#181B1E]"
              data-cursor="VOIR"
            >
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85"
                alt="Architecture et patios de Maison Éléa"
                className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Floating Architectural Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white text-xs backdrop-blur-md bg-black/40 p-4 rounded-xl border border-white/15">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
                    L’Écrin de Cocody
                  </span>
                  <span className="font-serif italic text-sm">Harmonie entre ombre et lumière</span>
                </div>
                <ArchitecturalEmblem size={38} className="text-[#C5A880]" />
              </div>
            </motion.div>

            {/* Parallax Secondary Layer (Vignette) */}
            <motion.div
              style={{ y: secondaryY }}
              className="hidden sm:block absolute -bottom-10 -left-8 w-48 sm:w-56 h-64 rounded-xl overflow-hidden shadow-2xl border-4 border-[#FAF8F5] z-20"
              data-cursor="VOIR"
            >
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                alt="Détail architectural intérieur Maison Éléa"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-widest text-white/90">
                Détail • Patio
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
