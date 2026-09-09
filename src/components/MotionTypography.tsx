import React from 'react';
import { motion, useInView } from 'motion/react';

interface MotionTypographyProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  italicWords?: string[];
  italicClassName?: string;
  once?: boolean;
}

export const MotionTypography: React.FC<MotionTypographyProps> = ({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  highlightWords = [],
  highlightClassName = 'text-[#C5A880]',
  italicWords = [],
  italicClassName = 'italic font-normal text-[#DFCEB6]',
  once = true,
}) => {
  const ref = React.useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once, amount: 0.2 });

  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.045,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: '110%',
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: '0%',
      filter: 'blur(0px)',
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1], // Luxury cubic-bezier
      },
    },
  };

  const Component = motion[as] as any;

  return (
    <Component
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-block ${className}`}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[,.?!:«»"']/g, '');
        const isHighlight = highlightWords.some((h) => cleanWord.toLowerCase() === h.toLowerCase());
        const isItalic = italicWords.some((i) => cleanWord.toLowerCase() === i.toLowerCase());

        let appliedClass = '';
        if (isHighlight) appliedClass = highlightClassName;
        else if (isItalic) appliedClass = italicClassName;

        return (
          <span key={idx} className="inline-block overflow-hidden mr-[0.25em] last:mr-0 align-top">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${appliedClass}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
};
