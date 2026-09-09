import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ArrowRight, Sparkles, Check, ChevronRight } from 'lucide-react';
import { EXPERIENCES_DATA } from '../data/hotelData';
import { Experience } from '../types';
import { CinematicTitle } from './motion/CinematicTitle';
import { MagneticButton } from './motion/MagneticButton';
import { MOTION_EASINGS } from '../motion/tokens';

interface ExperiencesSectionProps {
  onOpenRestaurantMenu: () => void;
  onOpenBooking: () => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  onOpenRestaurantMenu,
  onOpenBooking,
}) => {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES_DATA[0].id);

  const activeExp =
    EXPERIENCES_DATA.find((e) => e.id === activeId) || EXPERIENCES_DATA[0];

  return (
    <section id="experiences" className="py-24 md:py-36 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="border-b border-[#E7DFD5] pb-8 mb-16">
          <div className="flex items-center space-x-3 mb-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">04</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#70747A] font-medium">
              L'Art de Vivre
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <CinematicTitle
                title="Bien plus qu’un séjour. Une odyssée sensorielle."
                italicWords={['odyssée', 'sensorielle.']}
                as="h2"
                className="text-3xl sm:text-4xl md:text-5xl text-[#181B1E]"
              />
              <p className="text-sm md:text-base text-[#4A4D52] font-light max-w-xl mt-3">
                Du premier plongeon dans la piscine miroir aux rituels ancestraux du spa Akwaba,
                chaque expérience réveille vos sens et célèbre la douceur de vivre lagunaire.
              </p>
            </div>

            <MagneticButton
              onClick={onOpenBooking}
              variant="outline"
              className="px-6 py-3.5 self-start lg:self-end"
            >
              <span>Planifier une expérience</span>
            </MagneticButton>
          </div>
        </div>

        {/* Monumental Interactive Expanding Panels (Desktop & Tablet) */}
        <div className="hidden md:flex gap-4 h-[620px] w-full rounded-2xl overflow-hidden">
          {EXPERIENCES_DATA.map((exp, idx) => {
            const isActive = activeId === exp.id;

            return (
              <motion.div
                key={exp.id}
                layout
                onClick={() => setActiveId(exp.id)}
                onMouseEnter={() => setActiveId(exp.id)}
                transition={{ type: 'spring', damping: 28, stiffness: 220 }}
                style={{ flex: isActive ? 3.2 : 0.8 }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer group shadow-lg transition-shadow duration-500 bg-[#181B1E] ${
                  isActive ? 'ring-1 ring-[#C5A880]/50' : 'opacity-85 hover:opacity-100'
                }`}
                data-cursor={isActive ? 'DÉCOUVRIR' : 'VOIR'}
              >
                {/* Background Image with Zoom */}
                <motion.img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/85 via-black/40 to-black/20'
                      : 'bg-black/55 group-hover:bg-black/40'
                  }`}
                />

                {/* Collapsed Vertical Title (When not active) */}
                {!isActive && (
                  <div className="absolute inset-0 flex flex-col justify-between p-6 z-10 select-none">
                    <span className="font-mono text-xs text-[#C5A880]">0{idx + 1}</span>
                    <div className="rotate-180 [writing-mode:vertical-rl] text-white/90 text-base font-serif tracking-wider whitespace-nowrap">
                      {exp.title.replace(/«|»/g, '')}
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
                  </div>
                )}

                {/* Expanded Detailed Content (When active) */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10 text-white"
                  >
                    {/* Top Badges */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.25em] px-3.5 py-1 rounded-full bg-[#C5A880]/20 text-[#DFCEB6] border border-[#C5A880]/40 font-mono">
                        0{idx + 1} • {exp.category}
                      </span>
                      <div className="flex items-center space-x-2 text-xs text-white/70 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                        <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>{exp.timing.split('•')[0]}</span>
                      </div>
                    </div>

                    {/* Bottom Editorial Narrative */}
                    <div className="space-y-4 max-w-xl">
                      <div className="space-y-1">
                        <h3 className="font-serif text-3xl lg:text-4xl text-white font-light">
                          {exp.title}
                        </h3>
                        <p className="font-serif italic text-sm text-[#DFCEB6]">{exp.subtitle}</p>
                      </div>

                      <p className="text-xs lg:text-sm text-white/80 font-light leading-relaxed line-clamp-3">
                        {exp.description}
                      </p>

                      {/* Highlight Box */}
                      <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-white/90 flex items-start space-x-2.5">
                        <Sparkles className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                        <span>{exp.highlight}</span>
                      </div>

                      {/* Action Button */}
                      <div className="pt-2">
                        {exp.id === 'restaurant-ebene' ? (
                          <MagneticButton
                            onClick={(e) => {
                              onOpenRestaurantMenu();
                            }}
                            variant="gold"
                            cursorText="MENU"
                            className="px-6 py-3 text-xs"
                          >
                            <span>Découvrir la carte du Chef</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </MagneticButton>
                        ) : (
                          <MagneticButton
                            onClick={onOpenBooking}
                            variant="gold"
                            cursorText="RÉSERVER"
                            className="px-6 py-3 text-xs"
                          >
                            <span>Réserver cette expérience</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </MagneticButton>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Accordion Alternative */}
        <div className="md:hidden space-y-4">
          {EXPERIENCES_DATA.map((exp, idx) => {
            const isSelected = activeId === exp.id;
            return (
              <div
                key={exp.id}
                className="rounded-xl overflow-hidden bg-[#181B1E] text-white border border-white/10"
              >
                <div
                  onClick={() => setActiveId(isSelected ? '' : exp.id)}
                  className="relative h-48 w-full cursor-pointer overflow-hidden"
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-[#C5A880] block">
                        0{idx + 1} • {exp.category}
                      </span>
                      <h3 className="font-serif text-xl text-white">{exp.title}</h3>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-[#C5A880] transition-transform ${
                        isSelected ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </div>

                {isSelected && (
                  <div className="p-5 space-y-3 bg-[#181B1E]">
                    <p className="text-xs text-white/80 font-light leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="text-xs text-[#DFCEB6] font-serif italic">{exp.highlight}</div>
                    <div className="pt-2">
                      <MagneticButton
                        onClick={exp.id === 'restaurant-ebene' ? onOpenRestaurantMenu : onOpenBooking}
                        variant="gold"
                        className="w-full py-3 text-xs"
                      >
                        <span>En savoir plus</span>
                      </MagneticButton>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
