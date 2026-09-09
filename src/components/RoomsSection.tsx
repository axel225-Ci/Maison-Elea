import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Eye, Maximize2, Users, Bed, Sparkles, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';
import { Room } from '../types';
import { MagneticButton } from './motion/MagneticButton';
import { CinematicTitle } from './motion/CinematicTitle';
import { MOTION_EASINGS } from '../motion/tokens';

interface RoomsSectionProps {
  onSelectRoomDetail: (room: Room) => void;
  onBookRoom: (room: Room) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onSelectRoomDetail,
  onBookRoom,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Automatically update active room based on scroll position in the 360vh track
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const count = ROOMS_DATA.length;
      // Calculate segment
      const calculatedIndex = Math.min(
        count - 1,
        Math.max(0, Math.floor(latest * count))
      );
      setActiveIndex(calculatedIndex);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const activeRoom = ROOMS_DATA[activeIndex] || ROOMS_DATA[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : ROOMS_DATA.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < ROOMS_DATA.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      ref={containerRef}
      id="chambres"
      className="relative h-[360vh] bg-[#121416] text-[#FAF8F5]"
    >
      {/* Sticky Fullscreen Luxury Showcase Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden p-6 sm:p-10 md:p-14 z-10">
        {/* Top Architectural Header & Alcôve Index Tracker */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 z-20">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">02</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#DFCEB6] font-medium">
              Chambres & Suites d'Auteur
            </span>
          </div>

          {/* Direct Room Tab Switcher */}
          <div className="hidden md:flex items-center space-x-2 bg-white/5 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            {ROOMS_DATA.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => setActiveIndex(idx)}
                className={`text-xs uppercase tracking-wider px-3 py-1 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-[#C5A880] text-[#121416] font-semibold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                0{idx + 1} • {room.name.replace('Chambre ', '').replace('Suite ', '')}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[#C5A880] tracking-widest">
            {activeIndex + 1} / {ROOMS_DATA.length}
          </span>
        </div>

        {/* Center Stage: Immersive Room Showcase */}
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto py-6">
          {/* Left Column: Room Narrative & Specifications */}
          <div className="lg:col-span-6 z-20 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom.id}
                initial={{ opacity: 0, x: -30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 30, filter: 'blur(8px)' }}
                transition={{ duration: 0.65, ease: MOTION_EASINGS.luxury }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-mono px-2.5 py-1 rounded-full bg-[#C5A880]/15 border border-[#C5A880]/30">
                      {activeRoom.badge}
                    </span>
                    <span className="text-xs text-white/50 uppercase tracking-widest font-mono">
                      {activeRoom.category} • {activeRoom.floor}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light tracking-tight leading-[1.08]">
                    {activeRoom.name}
                  </h3>

                  <p className="font-serif italic text-base sm:text-lg text-[#DFCEB6]">
                    {activeRoom.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed max-w-xl">
                  {activeRoom.shortDesc}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 max-w-md">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-white/40 block">
                      Surface
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-white">
                      {activeRoom.surface} m²
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-white/40 block">
                      Capacité
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-white">
                      {activeRoom.capacity.adults} Ad.
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-white/40 block">
                      Tarif Nuit
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#C5A880]">
                      {activeRoom.priceFcfa.toLocaleString('fr-FR')} F
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton
                    onClick={() => onBookRoom(activeRoom)}
                    variant="gold"
                    cursorText="RÉSERVER"
                    className="px-6 py-3.5"
                  >
                    <span>Réserver cette suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => onSelectRoomDetail(activeRoom)}
                    variant="outline"
                    cursorText="VOIR"
                    className="px-6 py-3.5 text-white border-white/30 hover:border-white hover:bg-white/10"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Détails & Galerie</span>
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Monumental Visual Frame with Clip Wipe Transition */}
          <div className="lg:col-span-6 relative h-[380px] sm:h-[480px] md:h-[540px] w-full z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom.id}
                initial={{
                  clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
                  scale: 1.15,
                  opacity: 0,
                }}
                animate={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
                  scale: 0.95,
                  opacity: 0,
                }}
                transition={{ duration: 0.9, ease: MOTION_EASINGS.luxury }}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/15"
                data-cursor="VOIR"
                onClick={() => onSelectRoomDetail(activeRoom)}
              >
                <img
                  src={activeRoom.images[0]}
                  alt={activeRoom.name}
                  className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-1000 ease-out cursor-pointer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                {/* Floating View Feature Badge */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white text-xs backdrop-blur-md bg-black/40 p-3.5 rounded-xl border border-white/15">
                  <span className="font-serif italic text-xs sm:text-sm text-[#DFCEB6]">
                    {activeRoom.view}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-mono">
                    {activeRoom.bedType}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/50 z-20">
          <span className="hidden sm:inline font-light text-[11px]">
            Faites défiler pour naviguer à travers nos 4 alcôves exclusives
          </span>

          {/* Quick Arrow Jumpers */}
          <div className="flex items-center space-x-3 ml-auto">
            <button
              onClick={handlePrev}
              aria-label="Chambre précédente"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#C5A880] hover:text-[#C5A880] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Chambre suivante"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#C5A880] hover:text-[#C5A880] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
