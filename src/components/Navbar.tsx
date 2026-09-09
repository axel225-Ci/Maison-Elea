import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone, ArrowRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface NavbarProps {
  onOpenBooking: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onNavigateSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: "L'Hôtel", id: "introduction" },
    { label: "Chambres & Suites", id: "chambres" },
    { label: "Expériences", id: "experiences" },
    { label: "Restaurant & Bar", id: "restaurant" },
    { label: "Galerie", id: "galerie" },
    { label: "Localisation", id: "localisation" },
    { label: "Avis", id: "avis" },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <motion.header
        id="main-navbar"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-[#E7DFD5]/70'
            : 'bg-gradient-to-b from-black/70 via-black/35 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col items-start focus:outline-none"
            id="brand-logo"
            data-cursor="ACCUEIL"
          >
            <motion.span
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
              className={`font-serif tracking-[0.28em] text-xl md:text-2xl uppercase transition-colors duration-300 font-normal ${
                isScrolled ? 'text-[#181B1E]' : 'text-white'
              }`}
            >
              Maison Éléa
            </motion.span>
            <span
              className={`text-[9px] uppercase tracking-[0.35em] font-sans font-medium transition-colors duration-300 -mt-0.5 ${
                isScrolled ? 'text-[#C5A880]' : 'text-[#DFCEB6]'
              }`}
            >
              Abidjan • 5 Étoiles
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center space-x-7"
            aria-label="Navigation principale"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                onMouseEnter={() => setHoveredNav(item.id)}
                className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 relative py-1 focus:outline-none cursor-pointer ${
                  isScrolled
                    ? 'text-[#4A4D52] hover:text-[#181B1E]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {hoveredNav === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A880]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action & Phone */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
              className={`text-xs flex items-center space-x-2 transition-colors duration-300 group ${
                isScrolled ? 'text-[#70747A] hover:text-[#181B1E]' : 'text-white/80 hover:text-white'
              }`}
              title="Conciergerie téléphonique"
              id="nav-phone-contact"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A880] transition-transform duration-300 group-hover:rotate-12" />
              <span className="font-mono tracking-wider text-[11px]">{HOTEL_INFO.phone}</span>
            </a>

            <motion.button
              id="nav-reserve-btn"
              data-cursor="RÉSERVER"
              onClick={onOpenBooking}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-6 py-2.5 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 border focus:outline-none cursor-pointer flex items-center space-x-2 group overflow-hidden ${
                isScrolled
                  ? 'bg-[#181B1E] text-[#FAF8F5] border-[#181B1E] hover:bg-[#C5A880] hover:border-[#C5A880] hover:text-[#181B1E]'
                  : 'bg-white/10 backdrop-blur-md text-white border-white/40 hover:bg-white hover:text-[#181B1E] hover:border-white shadow-[0_4px_20px_rgba(0,0,0,0.15)]'
              }`}
            >
              <span className="relative z-10">Réserver</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              id="mobile-quick-reserve"
              onClick={onOpenBooking}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-medium border ${
                isScrolled
                  ? 'bg-[#181B1E] text-white border-[#181B1E]'
                  : 'bg-white/15 text-white border-white/30 backdrop-blur-sm'
              }`}
            >
              Réserver
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none transition-colors ${
                isScrolled ? 'text-[#181B1E]' : 'text-white'
              }`}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Animated Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-fullscreen-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#121416] text-[#FAF8F5] flex flex-col justify-between p-8 pt-24 lg:hidden overflow-y-auto"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="border-b border-[#2A2D31] pb-4 mb-6"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] block">
                  Maison Éléa • Abidjan
                </span>
                <p className="text-sm font-serif italic text-white/60 mt-1">
                  L’élégance, naturellement.
                </p>
              </motion.div>

              <nav className="flex flex-col space-y-3" aria-label="Navigation mobile">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + index * 0.04 }}
                    onClick={() => handleLinkClick(item.id)}
                    className="flex items-center justify-between text-left py-2.5 border-b border-white/5 text-lg font-serif tracking-wider hover:text-[#C5A880] transition-colors group cursor-pointer"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {item.label}
                    </span>
                    <span className="text-xs text-[#C5A880] font-mono">0{index + 1}</span>
                  </motion.button>
                ))}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="pt-8 border-t border-[#2A2D31] space-y-4"
            >
              <button
                id="mobile-menu-reserve-cta"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 bg-[#C5A880] hover:bg-[#D4AF37] text-[#121416] text-xs uppercase tracking-[0.24em] font-medium flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Réserver une chambre</span>
              </button>

              <div className="flex flex-col space-y-1 text-center text-xs text-white/50 pt-2">
                <span>{HOTEL_INFO.address}</span>
                <span className="font-mono text-[#C5A880]">{HOTEL_INFO.phone}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
