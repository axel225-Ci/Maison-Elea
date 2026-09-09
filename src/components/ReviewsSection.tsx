import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle2 } from 'lucide-react';
import { REVIEWS_DATA } from '../data/hotelData';
import { MotionTypography } from './MotionTypography';
import { AnimatedCounter } from './AnimatedCounter';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="avis" className="py-24 md:py-36 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-3"
        >
          <div className="flex items-center justify-center space-x-3 mb-2">
            <span className="font-mono text-xs text-[#C5A880] tracking-widest">09</span>
            <span className="h-px w-8 bg-[#C5A880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#70747A] font-medium">
              L’Expérience Vécue
            </span>
          </div>

          <h2
            id="reviews-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#181B1E] font-light tracking-tight"
          >
            <MotionTypography
              text="Quelques mots de nos voyageurs."
              italicWords={['voyageurs.']}
              as="span"
            />
          </h2>

          <p className="text-sm text-[#55585D] font-light">
            Découvrez les impressions sincères de nos hôtes après leur séjour à Maison Éléa.
          </p>
        </motion.div>

        {/* Testimonials Grid (Non-aggressive editorial cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {REVIEWS_DATA.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-2xl border border-[#E7DFD5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                {/* 5 Stars Rating with Staggered Scale */}
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.1 + i * 0.05, duration: 0.4 }}
                    >
                      <Star className="w-4 h-4 fill-[#C5A880] text-[#C5A880]" />
                    </motion.div>
                  ))}
                  <span className="text-xs text-[#70747A] ml-2 font-mono">5.0 / 5</span>
                </div>

                {/* Quote Text */}
                <blockquote className="text-sm md:text-[15px] text-[#2A2D31] leading-relaxed font-serif italic text-balance">
                  « {review.comment} »
                </blockquote>
              </div>

              {/* Author and Stay Info */}
              <div className="pt-6 border-t border-[#F5F1EB] mt-6 flex items-center space-x-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#E7DFD5]"
                />
                <div>
                  <div className="text-xs font-semibold text-[#181B1E] flex items-center space-x-1.5">
                    <span>{review.author}</span>
                    <CheckCircle2 className="w-3 h-3 text-[#C5A880]" title="Séjour vérifié" />
                  </div>
                  <div className="text-[11px] text-[#70747A]">
                    {review.location} • <span className="font-serif italic text-[#9B7D52]">{review.stayedRoom}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 pt-8 border-t border-[#E7DFD5] flex flex-wrap items-center justify-center gap-8 text-xs text-[#70747A] font-light"
        >
          <span className="flex items-center space-x-2">
            <span className="font-serif font-semibold text-[#181B1E] text-base">
              <AnimatedCounter to={9.8} decimals={1} suffix="/10" />
            </span>
            <span>Excellence Voyageurs</span>
          </span>
          <span>•</span>
          <span>Conciergerie Clefs d’Or</span>
          <span>•</span>
          <span>Certification Haute Hospitalité 2026</span>
          <span>•</span>
          <span>Maison Éco-engagée</span>
        </motion.div>
      </div>
    </section>
  );
};
