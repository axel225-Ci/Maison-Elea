import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/hotelData';
import { CinematicTitle } from './motion/CinematicTitle';
import { MOTION_EASINGS } from '../motion/tokens';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Three asynchronous parallax speeds for multi-layer depth
  const col1Parallax = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const col2Parallax = useTransform(scrollYProgress, [0, 1], ['14%', '-14%']);
  const col3Parallax = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  // Distribute items into 3 columns for desktop
  const col1 = filteredItems.filter((_, i) => i % 3 === 0);
  const col2 = filteredItems.filter((_, i) => i % 3 === 1);
  const col3 = filteredItems.filter((_, i) => i % 3 === 2);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightboxImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevLightboxImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <section
      ref={containerRef}
      id="galerie"
      className="py-24 md:py-36 bg-[#F4EFEA] text-[#181B1E] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E7DFD5] pb-8 mb-14 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs text-[#C5A880] tracking-widest">06</span>
              <span className="h-px w-8 bg-[#C5A880]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#70747A] font-medium">
                Photographie & Lieux
              </span>
            </div>

            <CinematicTitle
              title="L’émotion en lumière. Une poétique du regard."
              italicWords={['lumière.', 'regard.']}
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl text-[#181B1E]"
            />

            <p className="text-sm text-[#4A4D52] font-light">
              Parcourez les différents espaces de Maison Éléa : de l'architecture contemporaine aux
              détails feutrés de nos suites privées.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 self-start md:self-end bg-[#EAE3D6] p-1.5 rounded-full border border-[#DCD3C5]">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'hotel', label: 'Hôtel' },
              { id: 'rooms', label: 'Chambres' },
              { id: 'restaurant', label: 'Restaurant' },
              { id: 'pool', label: 'Piscine' },
              { id: 'spa', label: 'Spa' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] rounded-full transition-colors cursor-pointer font-medium z-10 ${
                  activeCategory === cat.id ? 'text-[#FAF8F5]' : 'text-[#55585D] hover:text-[#181B1E]'
                }`}
              >
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeGalleryTab"
                    className="absolute inset-0 bg-[#181B1E] rounded-full shadow-sm -z-10"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Multi-Layer Parallax Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Column 1 - Medium Speed */}
          <motion.div style={{ y: col1Parallax }} className="space-y-6 lg:space-y-8">
            {col1.map((item, idx) => {
              const fullIdx = filteredItems.findIndex((i) => i.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => openLightbox(fullIdx)}
                  data-cursor="AGRANDIR"
                  className="group relative rounded-xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] bg-[#181B1E] cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center scale-105 group-hover:scale-112 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
                        {item.category.toUpperCase()}
                      </span>
                      <h4 className="font-serif text-lg text-white">{item.title}</h4>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Column 2 - High Speed (Foreground layer) */}
          <motion.div style={{ y: col2Parallax }} className="space-y-6 lg:space-y-8 pt-0 md:pt-12">
            {col2.map((item, idx) => {
              const fullIdx = filteredItems.findIndex((i) => i.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => openLightbox(fullIdx)}
                  data-cursor="AGRANDIR"
                  className="group relative rounded-xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] bg-[#181B1E] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center scale-105 group-hover:scale-112 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
                        {item.category.toUpperCase()}
                      </span>
                      <h4 className="font-serif text-lg text-white">{item.title}</h4>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Column 3 - Gentle Depth Speed */}
          <motion.div style={{ y: col3Parallax }} className="space-y-6 lg:space-y-8 pt-0 md:pt-6">
            {col3.map((item, idx) => {
              const fullIdx = filteredItems.findIndex((i) => i.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => openLightbox(fullIdx)}
                  data-cursor="AGRANDIR"
                  className="group relative rounded-xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] bg-[#181B1E] cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center scale-105 group-hover:scale-112 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                      <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
                        {item.category.toUpperCase()}
                      </span>
                      <h4 className="font-serif text-lg text-white">{item.title}</h4>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20 cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={prevLightboxImage}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20 cursor-pointer"
              aria-label="Précédent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextLightboxImage}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20 cursor-pointer"
              aria-label="Suivant"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Image Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASINGS.luxury }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            >
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[80vh] object-contain mx-auto"
              />
              <div className="p-4 bg-[#181B1E] flex items-center justify-between text-white text-xs border-t border-white/10">
                <div>
                  <span className="text-[#C5A880] text-[10px] uppercase font-mono block">
                    {filteredItems[lightboxIndex].category.toUpperCase()}
                  </span>
                  <span className="font-serif text-base">{filteredItems[lightboxIndex].title}</span>
                </div>
                <span className="font-mono text-white/50">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
