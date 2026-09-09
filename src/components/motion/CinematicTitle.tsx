import React from 'react';
import { motion } from 'motion/react';
import { MOTION_EASINGS } from '../../motion/tokens';

interface CinematicTitleProps {
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span';
  className?: string;
  italicWords?: string[];
  goldWords?: string[];
  delay?: number;
  align?: 'left' | 'center' | 'right';
  revealType?: 'words' | 'lines' | 'blur';
}

export const CinematicTitle: React.FC<CinematicTitleProps> = ({
  title,
  subtitle,
  as: Component = 'h2',
  className = '',
  italicWords = [],
  goldWords = [],
  delay = 0,
  align = 'left',
  revealType = 'words',
}) => {
  const words = title.split(' ');

  const alignClass =
    align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass}`}>
      {subtitle && (
        <div className="overflow-hidden mb-2">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay, ease: MOTION_EASINGS.luxury }}
            className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#C5A880] font-sans font-medium block"
          >
            {subtitle}
          </motion.span>
        </div>
      )}

      <Component className={`font-serif font-light leading-[1.12] tracking-tight ${className}`}>
        {revealType === 'words' && (
          <span className="flex flex-wrap gap-x-[0.28em] gap-y-[0.1em] overflow-hidden py-1">
            {words.map((word, idx) => {
              const cleanWord = word.replace(/[^a-zA-ZÀ-ÿ]/g, '').toLowerCase();
              const isItalic = italicWords.some((w) =>
                word.toLowerCase().includes(w.toLowerCase())
              );
              const isGold = goldWords.some((w) =>
                word.toLowerCase().includes(w.toLowerCase())
              );

              return (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ y: '120%', opacity: 0, rotate: 2 }}
                    whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.85,
                      delay: delay + idx * 0.05,
                      ease: MOTION_EASINGS.luxury,
                    }}
                    className={`inline-block ${isItalic ? 'font-serif italic font-normal text-[#C5A880]' : ''} ${
                      isGold ? 'text-[#C5A880]' : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </span>
        )}

        {revealType === 'blur' && (
          <motion.span
            initial={{ opacity: 0, y: 25, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay, ease: MOTION_EASINGS.luxury }}
            className="inline-block"
          >
            {words.map((word, idx) => {
              const isItalic = italicWords.some((w) =>
                word.toLowerCase().includes(w.toLowerCase())
              );
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`inline-block mr-[0.25em] ${
                    isItalic ? 'font-serif italic text-[#C5A880]' : ''
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </motion.span>
        )}
      </Component>
    </div>
  );
};
