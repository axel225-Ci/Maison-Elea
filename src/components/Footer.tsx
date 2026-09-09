import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Instagram, Facebook, Mail, Phone, MapPin, Check } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenBooking }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setNewsletterSuccess(false);
      }, 4000);
    }
  };

  return (
    <footer id="main-footer" className="bg-[#121416] text-[#FAF8F5] pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Top Tier: Brand, Navigation, Contact & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Col 1: Brand & Identity (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-5"
          >
            <div className="flex flex-col items-start">
              <span className="font-serif tracking-[0.25em] text-2xl uppercase font-light text-white">
                Maison Éléa
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-sans font-medium -mt-0.5">
                Abidjan • 5 Étoiles
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-light max-w-sm">
              Une retraite hôtelière d’exception au bord de la lagune Ébrié, mêlant raffinement
              contemporain, art de vivre et bienveillance ivoirienne.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C5A880] text-white/80 hover:text-[#121416] flex items-center justify-center transition-colors"
                aria-label="Instagram de Maison Éléa"
              >
                <Instagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C5A880] text-white/80 hover:text-[#121416] flex items-center justify-center transition-colors"
                aria-label="Facebook de Maison Éléa"
              >
                <Facebook className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#tiktok"
                onClick={(e) => e.preventDefault()}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C5A880] text-white/80 hover:text-[#121416] flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="TikTok de Maison Éléa"
              >
                TK
              </motion.a>
            </div>
          </motion.div>

          {/* Col 2: Navigation Links (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-4"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#DFCEB6] font-medium block">
              Navigation
            </span>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li>
                <button
                  onClick={() => onNavigateSection('introduction')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  L’Hôtel
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('chambres')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Chambres & Suites
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('experiences')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Expériences & Bien-être
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('restaurant')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Restaurant « L’Ébène »
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('galerie')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Galerie Photographique
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('localisation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Situation & Contact
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Col 3: Contact & Conciergerie (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#DFCEB6] font-medium block">
              Informations
            </span>
            <div className="space-y-3 text-xs text-white/70">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" />
                <span>Cocody, Abidjan</span>
              </div>
              <div className="flex items-start space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" />
                <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-white font-mono">
                  {HOTEL_INFO.phone}
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-white break-all">
                  {HOTEL_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Col 4: Newsletter & Exclusive Offers (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 space-y-4"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#DFCEB6] font-medium block">
              Lettre d’Information
            </span>
            <p className="text-xs text-white/70 leading-relaxed">
              Recevez nos actualités et offres exclusives en avant-première.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  required
                  className="w-full bg-white/5 border border-white/20 rounded-xl px-3.5 py-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#C5A880] transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-[#C5A880] text-[#121416] rounded-lg flex items-center justify-center hover:bg-[#D4AF37] transition-colors cursor-pointer"
                  aria-label="S'inscrire à la newsletter"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              {newsletterSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-1.5 text-[11px] text-emerald-400 font-medium pt-1"
                >
                  <Check className="w-3 h-3" />
                  <span>Merci, votre inscription a été enregistrée avec succès.</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Prototype Client Notice */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center text-xs text-white/50 space-y-1">
          <p className="text-[#DFCEB6] font-medium">
            Note de présentation client :
          </p>
          <p>
            {HOTEL_INFO.isDemoNotice}
          </p>
        </div>

        {/* Bottom Tier: Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/45 gap-4">
          <div>
            © 2026 {HOTEL_INFO.name}. Tous droits réservés.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-white transition-colors cursor-pointer">Mentions Légales</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Politique de Confidentialité</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Conditions Générales de Vente</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
