import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Maximize2,
  Users,
  Bed,
  Sparkles,
  Check,
  Wifi,
  Wind,
  Tv,
  Coffee,
  Wine,
  ShieldCheck,
  Bell,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Room } from '../types';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onBookRoom: (room: Room) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onBookRoom,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!room) return null;

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  const getAmenityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wifi': return <Wifi className="w-4 h-4 text-[#C5A880]" />;
      case 'Wind': return <Wind className="w-4 h-4 text-[#C5A880]" />;
      case 'Tv': return <Tv className="w-4 h-4 text-[#C5A880]" />;
      case 'Coffee': return <Coffee className="w-4 h-4 text-[#C5A880]" />;
      case 'Wine': return <Wine className="w-4 h-4 text-[#C5A880]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-[#C5A880]" />;
      case 'Bell': return <Bell className="w-4 h-4 text-[#C5A880]" />;
      default: return <Sparkles className="w-4 h-4 text-[#C5A880]" />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        id="room-detail-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#FAF8F5] w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#E7DFD5] flex flex-col max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7DFD5] bg-white sticky top-0 z-20">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-medium block">
                {room.category} • {room.floor}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-[#181B1E] font-normal">
                {room.name}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#70747A] hover:text-[#181B1E] hover:bg-[#FAF8F5] rounded-full transition-colors cursor-pointer"
              aria-label="Fermer la vue détaillée"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
            {/* Image Gallery Carousel */}
            <div className="space-y-3">
              <div className="relative h-[320px] sm:h-[420px] md:h-[480px] w-full rounded-xl overflow-hidden bg-black/5 group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImageIndex}
                    src={room.images[activeImageIndex]}
                    alt={`${room.name} - Vue ${activeImageIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Prev / Next Arrows */}
                {room.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#181B1E] flex items-center justify-center backdrop-blur-sm shadow-md transition-transform hover:scale-108 cursor-pointer"
                      aria-label="Photo précédente"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#181B1E] flex items-center justify-center backdrop-blur-sm shadow-md transition-transform hover:scale-108 cursor-pointer"
                      aria-label="Photo suivante"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Photo Indicator */}
                <div className="absolute bottom-4 right-4 bg-black/60 text-white text-[10px] font-mono tracking-widest px-3 py-1 rounded-full backdrop-blur-sm">
                  {activeImageIndex + 1} / {room.images.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {room.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#C5A880] ring-2 ring-[#C5A880]/30 scale-[1.02]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Miniature" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Key Facts Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#F5F1EB] border border-[#E7DFD5]">
              <div className="flex items-center space-x-3">
                <Maximize2 className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <div className="text-[10px] text-[#70747A] uppercase tracking-wider">Superficie</div>
                  <div className="text-sm font-semibold text-[#181B1E]">{room.surface} m²</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <div className="text-[10px] text-[#70747A] uppercase tracking-wider">Capacité</div>
                  <div className="text-sm font-semibold text-[#181B1E]">{room.capacity.adults} adultes + {room.capacity.children} enf.</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Bed className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <div className="text-[10px] text-[#70747A] uppercase tracking-wider">Literie</div>
                  <div className="text-sm font-semibold text-[#181B1E] truncate">{room.bedType.split(' ')[1] || 'King Size'}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-[#C5A880]" />
                <div>
                  <div className="text-[10px] text-[#70747A] uppercase tracking-wider">Orientation</div>
                  <div className="text-sm font-semibold text-[#181B1E] truncate">{room.view}</div>
                </div>
              </div>
            </div>

            {/* Detailed Narrative */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#181B1E] font-light">
                L’Atmosphère & Le Concept
              </h3>
              <p className="text-sm md:text-base text-[#4A4D52] leading-relaxed font-light text-justify">
                {room.fullDesc}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#181B1E] font-light">
                Équipements & Confort en Chambre
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-[#E7DFD5]"
                  >
                    {getAmenityIcon(amenity.icon)}
                    <span className="text-xs text-[#2A2D31] font-medium">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bathroom & Luxury Care */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-[#181B1E] font-light">
                Salle de Bain d’Architecte & Bien-être
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {room.bathroomDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-[#55585D]">
                    <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Privileges */}
            <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E7DFD5] space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#9B7D52] font-semibold block">
                Privilèges Signature Inclus
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {room.servicesIncluded.map((service, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-[#4A4D52]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Action Footer */}
          <div className="px-6 py-4 bg-white border-t border-[#E7DFD5] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-20">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#70747A] block">Tarif officiel</span>
              <div className="flex items-baseline space-x-2">
                <span className="font-serif text-2xl font-semibold text-[#181B1E]">
                  {room.priceFcfa.toLocaleString('fr-FR')} FCFA
                </span>
                <span className="text-xs text-[#70747A]">
                  / nuitée (~{room.priceEur} €) • Taxes & petit-déjeuner inclus
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-3 border border-[#E7DFD5] hover:border-[#181B1E] text-xs uppercase tracking-widest text-[#181B1E] rounded-lg transition-colors cursor-pointer"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  onClose();
                  onBookRoom(room);
                }}
                className="w-1/2 sm:w-auto px-7 py-3 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-xs uppercase tracking-[0.2em] font-medium rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg cursor-pointer"
              >
                <span>Réserver cette chambre</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
