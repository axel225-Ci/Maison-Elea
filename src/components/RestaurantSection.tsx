import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Utensils, Wine, Clock, Coffee, Sparkles } from 'lucide-react';
import { CinematicTitle } from './motion/CinematicTitle';
import { MagneticButton } from './motion/MagneticButton';
import { ArchitecturalDivider } from './motion/ArchitecturalSvg';
import { MOTION_EASINGS } from '../motion/tokens';

interface Dish {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
}

const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'langouste',
    name: 'La Langouste Royale de Grand-Bassam',
    category: 'Entrée Signature',
    description: 'Pêche sauvage du jour, beurre blanc au fruit de la passion et poivre rare de Man, mousseline d’igname.',
    price: '38 000 FCFA',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'capitaine',
    name: 'Le Filet de Capitaine au Feu de Bois',
    category: 'Poisson Noble',
    description: 'Poisson noble de lagune, émulsion de kinkeliba frais, écume de citronnelle et manioc soufflé croustillant.',
    price: '32 000 FCFA',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'agneau',
    name: 'Le Carré d’Agneau en Croûte de Cacao',
    category: 'Plat de Résistance',
    description: 'Fèves torréfiées de Tiassalé, jus réduit au vieux rhum ivoirien, bananes plantains fondantes au miel d’acacia.',
    price: '36 000 FCFA',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'souffle',
    name: 'Le Soufflé Chaud au Cacao de Plantation',
    category: 'Dessert d’Auteur',
    description: 'Pur cru 72%, cœur coulant praliné aux noix de cajou de Korhogo, sorbet gingembre sauvage.',
    price: '18 000 FCFA',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=1200&q=85',
  },
];

interface RestaurantSectionProps {
  onOpenMenu: () => void;
  onOpenBooking: () => void;
}

export const RestaurantSection: React.FC<RestaurantSectionProps> = ({
  onOpenMenu,
  onOpenBooking,
}) => {
  const [hoveredDish, setHoveredDish] = useState<Dish>(SIGNATURE_DISHES[0]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll mask reveal for the culinary banner
  const maskClip = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    ['inset(15% 20% 15% 20% round 24px)', 'inset(0% 0% 0% 0% round 16px)']
  );
  const bannerScale = useTransform(scrollYProgress, [0.1, 0.5], [1.12, 1]);

  return (
    <section
      ref={sectionRef}
      id="restaurant"
      className="py-24 md:py-36 bg-[#121416] text-[#FAF8F5] relative overflow-hidden"
    >
      {/* Subtle Atmospheric Golden Glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#C5A880]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[#C5A880]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-white/15 pb-6 mb-16">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">05</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#DFCEB6] font-medium">
              Haute Gastronomie & Vins Rares
            </span>
          </div>

          <span className="text-xs font-serif italic text-white/50 hidden sm:inline">
            Restaurant « L'Ébène » • Chef Exécutif
          </span>
        </div>

        {/* Master Culinary Banner with Scroll Mask Reveal */}
        <div className="relative mb-20">
          <motion.div
            style={{ clipPath: maskClip }}
            className="relative h-[320px] sm:h-[420px] md:h-[480px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/15"
          >
            <motion.img
              style={{ scale: bannerScale }}
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=85"
              alt="Haute gastronomie au restaurant L'Ébène"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121416] via-[#121416]/50 to-transparent" />

            {/* Typography Floating in Banner */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-mono block">
                  Cuisine d’Auteur & Terroir Ivoirien
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-light">
                  L’Ébène, la haute table où les épices chantent.
                </h2>
              </div>

              <div className="flex items-center space-x-3">
                <MagneticButton
                  onClick={onOpenMenu}
                  variant="gold"
                  cursorText="MENU"
                  className="px-6 py-3.5"
                >
                  <span>Consulter la carte</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Signature Dishes Section with Live Image Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Signature Dishes List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2 mb-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-mono">
                Créations du Moment
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">
                Sélection du Menu Dégustation
              </h3>
            </div>

            <div className="space-y-3">
              {SIGNATURE_DISHES.map((dish, idx) => {
                const isHovered = hoveredDish.id === dish.id;

                return (
                  <div
                    key={dish.id}
                    onMouseEnter={() => setHoveredDish(dish)}
                    onClick={() => setHoveredDish(dish)}
                    className={`relative p-5 rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                      isHovered
                        ? 'bg-[#1C1F23] border-[#C5A880] shadow-[0_10px_30px_rgba(197,168,128,0.15)] ring-1 ring-[#C5A880]/40'
                        : 'bg-[#181B1E]/60 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {isHovered && (
                      <motion.div
                        layoutId="dishActivePill"
                        className="absolute top-0 bottom-0 left-0 w-1.5 bg-[#C5A880]"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1 pl-1">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-xs text-[#C5A880]/70">0{idx + 1}</span>
                        <h4 className="font-serif text-lg sm:text-xl text-white group-hover:text-[#C5A880]">
                          {dish.name}
                        </h4>
                      </div>
                      <span className="font-mono text-xs text-[#C5A880] font-medium self-end sm:self-auto">
                        {dish.price}
                      </span>
                    </div>

                    <p className="text-xs text-white/70 font-light pl-6 line-clamp-2">
                      {dish.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap gap-4 pt-6">
              <MagneticButton
                onClick={onOpenMenu}
                variant="outline"
                className="px-6 py-3.5 text-white border-white/25 hover:border-[#C5A880] hover:text-[#C5A880]"
              >
                <span>Voir les 6 temps du Chef</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenBooking}
                variant="gold"
                cursorText="RÉSERVER"
                className="px-6 py-3.5"
              >
                <span>Réserver une table</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Live Interactive Dish Preview Frame */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[440px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredDish.id}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                transition={{ duration: 0.5, ease: MOTION_EASINGS.luxury }}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20"
                data-cursor="DÉGUSTER"
              >
                <img
                  src={hoveredDish.image}
                  alt={hoveredDish.name}
                  className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/50 backdrop-blur-md border border-white/15">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-mono block">
                    {hoveredDish.category}
                  </span>
                  <span className="font-serif italic text-base text-white">
                    {hoveredDish.name}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
