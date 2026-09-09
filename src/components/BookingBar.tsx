import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Search, Minus, Plus } from 'lucide-react';
import { BookingState } from '../types';

interface BookingBarProps {
  onSearchAvailability: (searchParams: Partial<BookingState>) => void;
}

export const BookingBar: React.FC<BookingBarProps> = ({ onSearchAvailability }) => {
  // Default: checkIn tomorrow, checkOut in 3 days
  const today = new Date();
  const defaultCheckIn = new Date(today.setDate(today.getDate() + 1)).toISOString().split('T')[0];
  const defaultCheckOut = new Date(today.setDate(today.getDate() + 3)).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);
  const [guestsPopoverOpen, setGuestsPopoverOpen] = useState(false);

  // Calculate nights
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchAvailability({
      checkIn,
      checkOut,
      adults,
      children,
      roomsCount,
    });
  };

  return (
    <motion.div
      id="booking-bar-wrapper"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 md:-mt-14"
    >
      <div
        id="booking-engine-bar"
        className="bg-[#FAF8F5] border border-[#E7DFD5] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-4 md:p-6 rounded-2xl transition-all"
      >
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center">
          {/* Arrivée */}
          <div className="md:col-span-3 group border border-[#E7DFD5] bg-white rounded-xl p-3 hover:border-[#C5A880] transition-colors shadow-xs">
            <label
              htmlFor="booking-checkin"
              className="text-[10px] uppercase tracking-[0.2em] text-[#70747A] font-medium flex items-center space-x-1.5 mb-1 cursor-pointer"
            >
              <Calendar className="w-3 h-3 text-[#C5A880]" />
              <span>Arrivée</span>
            </label>
            <input
              type="date"
              id="booking-checkin"
              value={checkIn}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-[#181B1E] text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
              required
            />
          </div>

          {/* Départ */}
          <div className="md:col-span-3 group border border-[#E7DFD5] bg-white rounded-xl p-3 hover:border-[#C5A880] transition-colors relative shadow-xs">
            <div className="flex justify-between items-center mb-1">
              <label
                htmlFor="booking-checkout"
                className="text-[10px] uppercase tracking-[0.2em] text-[#70747A] font-medium flex items-center space-x-1.5 cursor-pointer"
              >
                <Calendar className="w-3 h-3 text-[#C5A880]" />
                <span>Départ</span>
              </label>
              <span className="text-[10px] font-mono text-[#C5A880] bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E7DFD5]">
                {nights} {nights > 1 ? 'nuits' : 'nuit'}
              </span>
            </div>
            <input
              type="date"
              id="booking-checkout"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-[#181B1E] text-xs sm:text-sm font-medium focus:outline-none cursor-pointer"
              required
            />
          </div>

          {/* Voyageurs & Chambres Popover Selector */}
          <div className="md:col-span-3 relative">
            <div
              id="booking-guests-selector-btn"
              onClick={() => setGuestsPopoverOpen(!guestsPopoverOpen)}
              className="border border-[#E7DFD5] bg-white rounded-xl p-3 hover:border-[#C5A880] transition-colors cursor-pointer shadow-xs"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#70747A] font-medium flex items-center space-x-1.5 mb-1">
                <Users className="w-3 h-3 text-[#C5A880]" />
                <span>Voyageurs & Chambres</span>
              </span>
              <div className="text-xs sm:text-sm text-[#181B1E] font-medium truncate">
                {adults} Adulte{adults > 1 ? 's' : ''} • {children > 0 ? `${children} Enf.` : '0 Enf.'} • {roomsCount} Ch.
              </div>
            </div>

            {/* Dropdown counter */}
            <AnimatePresence>
              {guestsPopoverOpen && (
                <motion.div
                  id="booking-guests-dropdown"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#E7DFD5] shadow-2xl rounded-xl p-4 z-30 space-y-3"
                >
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-[#181B1E]">Adultes</div>
                      <div className="text-[10px] text-[#70747A]">Dès 13 ans</div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <button
                        type="button"
                        disabled={adults <= 1}
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] disabled:opacity-30 cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-medium font-mono">{adults}</span>
                      <button
                        type="button"
                        disabled={adults >= 8}
                        onClick={() => setAdults(Math.min(8, adults + 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between border-t border-[#F5F1EB] pt-2">
                    <div>
                      <div className="text-xs font-medium text-[#181B1E]">Enfants</div>
                      <div className="text-[10px] text-[#70747A]">0 à 12 ans</div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <button
                        type="button"
                        disabled={children <= 0}
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] disabled:opacity-30 cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-medium font-mono">{children}</span>
                      <button
                        type="button"
                        disabled={children >= 6}
                        onClick={() => setChildren(Math.min(6, children + 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Rooms */}
                  <div className="flex items-center justify-between border-t border-[#F5F1EB] pt-2">
                    <div>
                      <div className="text-xs font-medium text-[#181B1E]">Chambres</div>
                      <div className="text-[10px] text-[#70747A]">Nombre de chambres</div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <button
                        type="button"
                        disabled={roomsCount <= 1}
                        onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] disabled:opacity-30 cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-medium font-mono">{roomsCount}</span>
                      <button
                        type="button"
                        disabled={roomsCount >= 4}
                        onClick={() => setRoomsCount(Math.min(4, roomsCount + 1))}
                        className="w-7 h-7 rounded-md border border-[#E7DFD5] flex items-center justify-center text-xs hover:bg-[#FAF8F5] cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestsPopoverOpen(false)}
                    className="w-full mt-2 py-2 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-[10px] uppercase tracking-wider rounded-lg font-medium cursor-pointer transition-colors"
                  >
                    Appliquer
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bouton de recherche */}
          <div className="md:col-span-3">
            <motion.button
              type="submit"
              id="booking-submit-search"
              data-cursor="DISPONIBILITÉS"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-4 bg-[#181B1E] hover:bg-[#C5A880] text-[#FAF8F5] hover:text-[#181B1E] text-xs uppercase tracking-[0.2em] font-medium rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-md cursor-pointer group"
            >
              <Search className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span className="truncate">Vérifier les disponibilités</span>
            </motion.button>
          </div>
        </form>

        {/* Reassurance Micro-banner */}
        <div className="mt-3 pt-3 border-t border-[#E7DFD5]/60 flex flex-wrap items-center justify-between text-[10px] text-[#70747A] tracking-wider px-1">
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Meilleur tarif officiel garanti • Aucun frais caché</span>
          </span>
          <span className="hidden sm:inline">Annulation gratuite jusqu'à 48h avant séjour</span>
          <span>Accueil VIP personnalisé</span>
        </div>
      </div>
    </motion.div>
  );
};
