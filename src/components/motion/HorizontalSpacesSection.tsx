import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';
import { CinematicTitle } from './CinematicTitle';

interface SpacePanel {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: string[];
}

const SPACES: SpacePanel[] = [
  {
    id: 'alcoves',
    tag: 'ESPACE 01 • RÉSIDENCE',
    title: 'Les Alcôves & Suites',
    subtitle: 'Matières nobles et lumière lagunaire',
    description:
      'Chaque suite conjugue bois d’iroko sculpté, draps en lin lavé et baies vitrées toute hauteur ouvertes sur les jardins tropicaux.',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
    specs: ['38 à 135 m²', 'Terrasses privatives', 'Majordome 24/7'],
  },
  {
    id: 'ebene',
    tag: 'ESPACE 02 • HAUTE TABLE',
    title: 'Restaurant L’Ébène',
    subtitle: 'Gastronomie d’émotion ivoirienne',
    description:
      'Une partition culinaire de haut vol sublimant langoustes sauvages de Grand-Bassam, cacao brut de Tiassalé et poivres de Man.',
    image:
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=85',
    specs: ['Menu 6 services', 'Cave 350 références', 'Terrasse dînatoire'],
  },
  {
    id: 'akwaba',
    tag: 'ESPACE 03 • SANCTUAIRE',
    title: 'Spa & Rituels Akwaba',
    subtitle: 'Lenteur, sérénité & soins holistiques',
    description:
      'Beurre de karité précieux, huiles de graines de baobab et bains de vapeur parfumée dans un cocon d’ardoise et marbre vert forêt.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    specs: ['400 m² d’espaces', 'Hammam traditionnel', 'Rituels Akan'],
  },
  {
    id: 'piscine',
    tag: 'ESPACE 04 • OASIS D’EAU',
    title: 'La Piscine Miroir',
    subtitle: 'Une nappe d’eau suspendue sur la lagune',
    description:
      'Bassin de nage de 25 mètres à débordement perpétuel, cabanas ombragées de voiles de lin et brise tiède venant des eaux calmes.',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
    specs: ['Chauffée 28°C', 'Service au transat', 'Vue panoramique 180°'],
  },
  {
    id: 'cacao',
    tag: 'ESPACE 05 • CLUB PRISÉ',
    title: 'Le Lounge Le Cacao',
    subtitle: 'Mixologie signature & jazz acoustique',
    description:
      'Fauteuils en cuir patiné, sélection de rhums caribéens d’exception et kora contemporaine lors de soirées intimistes réservées.',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=85',
    specs: ['Cocktails d’auteur', 'Cave à cigares', 'Live Sessions'],
  },
];

interface HorizontalSpacesSectionProps {
  onExploreSpace?: (spaceId: string) => void;
}

export const HorizontalSpacesSection: React.FC<HorizontalSpacesSectionProps> = ({
  onExploreSpace,
}) => {
  const targetRef = useRef<HTMLDivElement>(null);

  // Bind scroll progress to the total height of the pinned section
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate translation range for 5 full-width cards
  const x = useTransform(scrollYProgress, [0, 1], ['1%', '-72%']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={targetRef}
      id="espaces-panoramiques"
      className="relative h-[360vh] bg-[#121416] text-[#FAF8F5]"
    >
      {/* Sticky Fullscreen Frame */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden py-10 md:py-14 px-6 md:px-12">
        {/* Top Control Bar with Storytelling Header */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 z-20">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">03</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#DFCEB6] font-medium">
              Immersion Panoramique
            </span>
          </div>

          {/* Scrub Indicator */}
          <div className="hidden sm:flex items-center space-x-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Défilement Horizontal
            </span>
            <div className="w-32 h-[2px] bg-white/20 rounded-full overflow-hidden">
              <motion.div style={{ width: progressWidth }} className="h-full bg-[#C5A880]" />
            </div>
          </div>
        </div>

        {/* The Horizontal Moving Canvas */}
        <div
          className="relative flex-1 flex items-center my-auto overflow-hidden cursor-grab active:cursor-grabbing"
          data-cursor="DÉFILER"
        >
          <motion.div
            style={{ x }}
            className="flex items-center gap-8 md:gap-14 pl-2 will-change-transform"
          >
            {SPACES.map((space, idx) => (
              <div
                key={space.id}
                className="relative w-[85vw] sm:w-[70vw] md:w-[58vw] lg:w-[48vw] shrink-0 rounded-2xl overflow-hidden bg-[#1C1F23] border border-white/10 group shadow-2xl"
              >
                {/* Image Container with Zoom & Overlay */}
                <div className="relative h-[48vh] sm:h-[52vh] md:h-[56vh] w-full overflow-hidden">
                  <motion.img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121416] via-[#121416]/40 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-5 left-5 z-10">
                    <span className="text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#C5A880] border border-[#C5A880]/30 font-medium">
                      {space.tag}
                    </span>
                  </div>

                  {/* Spec Pills */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap gap-2">
                    {space.specs.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] uppercase tracking-wider text-white/90 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Editorial Information Footer inside Card */}
                <div className="p-6 md:p-8 space-y-3 bg-[#181B1E]">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-2xl md:text-3xl text-white font-normal group-hover:text-[#C5A880] transition-colors">
                      {space.title}
                    </h3>
                    <span className="font-mono text-xs text-[#C5A880]/70">0{idx + 1} / 05</span>
                  </div>

                  <p className="font-serif italic text-xs md:text-sm text-[#DFCEB6]">
                    {space.subtitle}
                  </p>

                  <p className="text-xs text-white/70 font-light leading-relaxed line-clamp-2">
                    {space.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Instructional Note */}
        <div className="flex items-center justify-between text-xs text-white/50 pt-3 border-t border-white/10 z-20">
          <div className="flex items-center space-x-2">
            <Compass className="w-3.5 h-3.5 text-[#C5A880]" />
            <span className="text-[11px] font-light">
              Faites défiler pour explorer les 5 sanctuaires de Maison Éléa
            </span>
          </div>

          <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-mono">
            Maison Éléa • Abidjan
          </span>
        </div>
      </div>
    </section>
  );
};
