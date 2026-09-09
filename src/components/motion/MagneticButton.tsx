import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { MOTION_EASINGS } from '../../motion/tokens';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number; // How far the button moves (0 to 1)
  variant?: 'gold' | 'dark' | 'outline' | 'ghost';
  id?: string;
  cursorText?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = '',
  strength = 0.35,
  variant = 'gold',
  id,
  cursorText,
  type = 'button',
  disabled = false,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);

  const springConfig = MOTION_EASINGS.spring.magnetic;
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);
  const smoothTextX = useSpring(textX, springConfig);
  const smoothTextY = useSpring(textY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    x.set(distanceX * strength);
    y.set(distanceY * strength);
    textX.set(distanceX * (strength * 0.45));
    textY.set(distanceY * (strength * 0.45));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    textX.set(0);
    textY.set(0);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'gold':
        return 'bg-[#C5A880] text-[#121416] hover:bg-[#D4AF37] shadow-[0_10px_30px_rgba(197,168,128,0.25)]';
      case 'dark':
        return 'bg-[#181B1E] text-white hover:bg-[#C5A880] hover:text-[#181B1E] shadow-md';
      case 'outline':
        return 'bg-transparent text-[#181B1E] border border-[#181B1E]/30 hover:border-[#181B1E] hover:bg-[#181B1E]/5';
      case 'ghost':
        return 'bg-transparent text-[#181B1E] hover:text-[#C5A880] hover:bg-black/5';
      default:
        return '';
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorText}
      style={{ x: smoothX, y: smoothY }}
      whileTap={{ scale: 0.96 }}
      className={`relative inline-flex items-center justify-center font-sans uppercase tracking-[0.2em] text-xs font-semibold rounded-xl cursor-pointer select-none transition-colors duration-300 overflow-hidden ${getVariantStyles()} ${className}`}
    >
      <motion.span
        style={{ x: smoothTextX, y: smoothTextY }}
        className="relative z-10 flex items-center justify-center gap-2 pointer-events-none"
      >
        {children}
      </motion.span>
    </motion.button>
  );
};
