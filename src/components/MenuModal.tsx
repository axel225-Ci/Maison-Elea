import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { RESTAURANT_MENU } from '../data/hotelData';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveTable: () => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({ isOpen, onClose, onReserveTable }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="restaurant-menu-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#FAF8F5] text-[#181B1E] w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#E7DFD5] flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E7DFD5] bg-white sticky top-0 z-20">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-medium block">
                  Maison Éléa • Haute Table
                </span>
                <h2 className="font-serif text-2xl text-[#181B1E] font-normal">
                  Menu du Restaurant « L’Ébène »
                </h2>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-[#70747A] hover:text-[#181B1E] hover:bg-[#FAF8F5] rounded-full transition-colors cursor-pointer"
                aria-label="Fermer la carte"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center space-x-2 px-6 py-3 bg-[#F5F1EB] border-b border-[#E7DFD5] overflow-x-auto">
              {RESTAURANT_MENU.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(idx)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.18em] rounded-full whitespace-nowrap transition-colors font-medium cursor-pointer z-10 ${
                    activeCategory === idx
                      ? 'text-white'
                      : 'text-[#6A6E74] hover:text-[#181B1E]'
                  }`}
                >
                  {activeCategory === idx && (
                    <motion.div
                      layoutId="menuTabBg"
                      className="absolute inset-0 bg-[#181B1E] rounded-full shadow-sm -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>

            {/* Menu Items Content */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-8 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-8"
                >
                  <div className="text-center max-w-lg mx-auto pb-4 border-b border-[#E7DFD5]">
                    <h3 className="font-serif text-2xl text-[#181B1E] font-light mb-1">
                      {RESTAURANT_MENU[activeCategory].title}
                    </h3>
                    <p className="text-xs font-serif italic text-[#70747A]">
                      {RESTAURANT_MENU[activeCategory].subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {RESTAURANT_MENU[activeCategory].items.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                        className="p-5 rounded-xl bg-white border border-[#E7DFD5] hover:border-[#C5A880] transition-colors space-y-2 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="font-serif text-lg text-[#181B1E] font-medium leading-snug">
                              {item.name}
                            </h4>
                            {item.dietary && (
                              <span className="inline-block mt-1 text-[9px] uppercase tracking-[0.2em] font-medium text-[#C5A880] bg-[#FAF5EE] px-2 py-0.5 rounded border border-[#C5A880]/30">
                                {item.dietary}
                              </span>
                            )}
                          </div>
                          <span className="font-serif text-base font-semibold text-[#181B1E] whitespace-nowrap">
                            {item.priceFcfa.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>

                        <p className="text-xs text-[#55585D] leading-relaxed font-light">
                          {item.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E7DFD5] text-center text-xs text-[#70747A] font-light">
                    Tous nos poissons proviennent de la pêche artisanale locale de Grand-Bassam et Assinie.
                    Légumes issus de notre potager biologique et maraîchers de la lagune.
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-white border-t border-[#E7DFD5] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0">
              <div className="text-xs text-[#70747A]">
                Service du midi : 12h00 - 15h00 • Service du soir : 19h30 - 23h00
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onClose();
                  onReserveTable();
                }}
                className="w-full sm:w-auto px-7 py-3 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-xs uppercase tracking-[0.2em] font-medium rounded-xl transition-all cursor-pointer shadow-md"
              >
                Réserver une table au restaurant
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
