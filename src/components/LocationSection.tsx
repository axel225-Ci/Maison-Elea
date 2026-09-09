import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Navigation, Car, Clock, Compass, ArrowUpRight } from 'lucide-react';
import { HOTEL_INFO, LOCATION_HIGHLIGHTS } from '../data/hotelData';
import { MotionTypography } from './MotionTypography';

export const LocationSection: React.FC = () => {
  const [activePin, setActivePin] = useState<string>('hotel');

  const pins = [
    {
      id: 'hotel',
      name: 'Maison Éléa',
      type: 'Hôtel 5 Étoiles',
      x: '52%',
      y: '45%',
      isPrimary: true,
      desc: 'Boulevard Lagunaire, Cocody Ambassades'
    },
    {
      id: 'airport',
      name: 'Aéroport Félix-Houphouët-Boigny',
      type: 'Aéroport International',
      x: '75%',
      y: '78%',
      isPrimary: false,
      desc: '25 min en navette VIP privée'
    },
    {
      id: 'plateau',
      name: 'Le Plateau',
      type: 'Quartier des Affaires & Ministères',
      x: '38%',
      y: '52%',
      isPrimary: false,
      desc: '10 min par le pont HKB'
    },
    {
      id: 'culture',
      name: 'Galerie Cécile Fakhoury',
      type: 'Art Contemporain Africain',
      x: '58%',
      y: '38%',
      isPrimary: false,
      desc: '5 min de l’hôtel'
    },
    {
      id: 'bassam',
      name: 'Grand-Bassam',
      type: 'Cité Balnéaire Historique UNESCO',
      x: '88%',
      y: '68%',
      isPrimary: false,
      desc: '45 min en excursion privée'
    }
  ];

  return (
    <section id="localisation" className="py-24 md:py-36 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="border-b border-[#E7DFD5] pb-8 mb-16"
        >
          <div className="flex items-center space-x-3 mb-3">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">08</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#70747A] font-medium">
              Situation & Accès
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2
                id="location-heading"
                className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#181B1E] font-light tracking-tight"
              >
                <MotionTypography
                  text="Votre adresse au cœur d’Abidjan."
                  italicWords={['d’Abidjan.']}
                  as="span"
                />
              </h2>
              <p className="text-sm md:text-base text-[#4A4D52] font-light max-w-xl mt-3">
                Niché dans le quartier résidentiel paisible de Cocody, Maison Éléa allie la discrétion
                diplomatique à la proximité immédiate du centre d’affaires du Plateau.
              </p>
            </div>

            <div className="flex items-center space-x-2 bg-[#FAF5EE] border border-[#E7DFD5] px-4 py-2 rounded-xl text-xs text-[#181B1E] font-medium shadow-sm">
              <Compass className="w-4 h-4 text-[#C5A880]" />
              <span>Coordonnées GPS : 5°19&apos;32&quot; N • 3°59&apos;44&quot; W</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Address, Distances & Private Transfers */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="p-6 rounded-2xl bg-white border border-[#E7DFD5] shadow-sm space-y-4"
              >
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#C5A880] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#181B1E]">
                      {HOTEL_INFO.name}
                    </h3>
                    <p className="text-xs text-[#55585D] mt-0.5">
                      {HOTEL_INFO.address}
                    </p>
                    <p className="text-xs text-[#70747A] font-mono mt-1">
                      Cocody, Abidjan • Côte d’Ivoire
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E7DFD5] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
                    className="flex items-center space-x-2 text-xs text-[#2A2D31] hover:text-[#C5A880] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C5A880]" />
                    <span className="font-mono">{HOTEL_INFO.phone}</span>
                  </a>

                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="flex items-center space-x-2 text-xs text-[#2A2D31] hover:text-[#C5A880] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-[#C5A880]" />
                    <span className="truncate">{HOTEL_INFO.email}</span>
                  </a>
                </div>
              </motion.div>

              {/* Points d'Intérêt & Distances */}
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#70747A] font-medium block">
                  Distances Clés & Accès
                </span>
                <div className="space-y-2">
                  {LOCATION_HIGHLIGHTS.map((spot, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.07 }}
                      className="p-3 bg-white rounded-xl border border-[#E7DFD5] flex items-center justify-between hover:border-[#C5A880] transition-all hover:shadow-sm"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#181B1E] block">{spot.name}</span>
                        <span className="text-[10px] text-[#70747A] flex items-center space-x-1 mt-0.5">
                          <Clock className="w-3 h-3 text-[#C5A880]" />
                          <span>{spot.duration}</span>
                        </span>
                      </div>
                      <span className="text-xs font-mono font-medium text-[#9B7D52] bg-[#FAF5EE] px-2.5 py-1 rounded-md">
                        {spot.distance}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* VIP Airport Transfer Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="p-5 rounded-2xl bg-[#181B1E] text-white space-y-2 shadow-xl"
            >
              <div className="flex items-center space-x-2 text-xs text-[#DFCEB6] uppercase tracking-wider font-medium">
                <Car className="w-4 h-4 text-[#C5A880]" />
                <span>Service de Navette Aéroport VIP</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Accueil personnalisé dès la passerelle de l’Aéroport Félix-Houphouët-Boigny,
                prise en charge de vos bagages et transfert en berline Mercedes climatisée avec Wi-Fi à bord.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Stylized Luxury Vector Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-[#EFE9DF] rounded-2xl border border-[#E0D8CC] p-4 sm:p-6 shadow-xl flex flex-col justify-between relative overflow-hidden min-h-[480px]"
          >
            {/* Map Top Bar */}
            <div className="flex items-center justify-between mb-4 z-10">
              <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#E7DFD5] text-xs font-medium text-[#181B1E] shadow-sm">
                <Navigation className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Carte interactive stylisée de la région d'Abidjan</span>
              </div>

              <div className="text-[10px] text-[#70747A] font-mono bg-white/80 px-2 py-1 rounded">
                Échelle indicative
              </div>
            </div>

            {/* Stylized Vector Visual Map Container */}
            <div className="relative flex-1 w-full bg-[#E5DDCF] rounded-xl overflow-hidden border border-[#D9D0C1] shadow-inner flex items-center justify-center p-6">
              {/* Stylized Lagoon Graphic (Lagune Ébrié representation in subtle blue-gray) */}
              <svg className="absolute inset-0 w-full h-full opacity-70" preserveAspectRatio="none" viewBox="0 0 400 300">
                {/* Water Path */}
                <path
                  d="M0,130 C80,120 120,180 200,160 C260,140 320,200 400,170 L400,240 C340,260 250,220 190,250 C120,280 60,220 0,260 Z"
                  fill="#C6D3D9"
                />
                <path
                  d="M100,170 C160,175 220,160 250,180 L250,195 C220,175 160,190 100,185 Z"
                  fill="#B0C2CB"
                />
                {/* Coastal Coastline */}
                <path
                  d="M0,280 Q200,270 400,290 L400,300 L0,300 Z"
                  fill="#9CB4BF"
                />
              </svg>

              {/* Map Labels for orientation */}
              <div className="absolute top-6 left-8 text-[11px] uppercase tracking-[0.25em] font-serif text-[#7A746B]">
                Cocody Ambassades
              </div>
              <div className="absolute top-28 left-12 text-[10px] uppercase tracking-widest text-[#8A847B]">
                Le Plateau
              </div>
              <div className="absolute bottom-16 left-1/3 text-[10px] uppercase tracking-[0.3em] font-serif text-[#6D8A99] italic">
                ~ Lagune Ébrié ~
              </div>
              <div className="absolute bottom-6 right-10 text-[10px] uppercase tracking-widest text-[#7A746B]">
                Océan Atlantique
              </div>

              {/* Interactive Pins */}
              {pins.map((pin) => {
                const isActive = activePin === pin.id;
                return (
                  <div
                    key={pin.id}
                    style={{ left: pin.x, top: pin.y }}
                    onClick={() => setActivePin(pin.id)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                  >
                    {pin.isPrimary ? (
                      /* Hotel Star Pin with continuous radar waves */
                      <div className="relative flex flex-col items-center">
                        <span className="absolute -inset-2 rounded-full bg-[#C5A880]/30 animate-ping pointer-events-none" />
                        <span className="absolute -inset-4 rounded-full bg-[#C5A880]/15 animate-pulse pointer-events-none" />

                        <div className="w-11 h-11 rounded-full bg-[#181B1E] border-2 border-[#C5A880] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 relative z-10">
                          <span className="font-serif text-xs text-[#DFCEB6] font-bold">MÉ</span>
                        </div>
                        <div className="mt-1.5 px-2.5 py-0.5 bg-[#181B1E] text-[#FAF8F5] text-[10px] font-medium tracking-wider rounded-md shadow-lg whitespace-nowrap relative z-10">
                          {pin.name}
                        </div>
                      </div>
                    ) : (
                      /* Secondary Pins */
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                            isActive
                              ? 'bg-[#C5A880] border-[#181B1E] scale-125 shadow-md'
                              : 'bg-white border-[#70747A] hover:bg-[#C5A880]'
                          }`}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#181B1E]" />
                        </div>
                        <span className="text-[9px] font-sans font-medium text-[#222426] bg-white/85 px-1.5 py-0.5 rounded shadow-xs mt-1 whitespace-nowrap hidden sm:inline">
                          {pin.name.split(' ')[0]}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Pin Info Card */}
            <AnimatePresence mode="wait">
              {activePin && (
                <motion.div
                  key={activePin}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#E7DFD5] flex items-center justify-between gap-4 z-10 shadow-sm"
                >
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold block">
                      {pins.find((p) => p.id === activePin)?.type}
                    </span>
                    <div className="text-sm font-medium text-[#181B1E]">
                      {pins.find((p) => p.id === activePin)?.name}
                    </div>
                    <div className="text-xs text-[#70747A]">
                      {pins.find((p) => p.id === activePin)?.desc}
                    </div>
                  </div>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent('Cocody Abidjan Côte d\'Ivoire')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#181B1E] hover:bg-[#C5A880] text-white hover:text-[#181B1E] text-[11px] uppercase tracking-wider rounded-lg transition-colors flex items-center space-x-1.5 shrink-0 cursor-pointer shadow-sm"
                  >
                    <span>Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
