import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { MOTION_EASINGS } from '../../motion/tokens';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string; // e.g. 'aspect-[4/5]', 'aspect-[16/9]'
  cursorText?: string;
  enableTilt?: boolean;
  priority?: boolean;
  onClick?: () => void;
  caption?: string;
}

export const RevealImage: React.FC<RevealImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/3]',
  cursorText,
  enableTilt = true,
  onClick,
  caption,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // 3D Perspective Tilt on Mouse
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);

  const springConfig = { damping: 25, stiffness: 260 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);
  const smoothScale = useSpring(scale, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -5; // max 5 deg tilt
    const rY = ((x - centerX) / centerX) * 5;

    rotateX.set(rX);
    rotateY.set(rY);
    scale.set(1.02);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <div className="relative group overflow-hidden">
      <motion.div
        ref={containerRef}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor={cursorText}
        style={{
          perspective: 1200,
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          scale: smoothScale,
        }}
        initial={{ clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', opacity: 0 }}
        whileInView={{
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          opacity: 1,
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: MOTION_EASINGS.luxury }}
        className={`relative overflow-hidden rounded-xl bg-[#1C1F23] cursor-pointer ${aspectRatio} ${className}`}
      >
        <motion.img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          initial={{ scale: 1.18, filter: 'blur(8px)' }}
          animate={{
            scale: isLoaded ? 1.05 : 1.18,
            filter: isLoaded ? 'blur(0px)' : 'blur(8px)',
          }}
          transition={{ duration: 1.4, ease: MOTION_EASINGS.luxury }}
          whileHover={{ scale: 1.08 }}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out will-change-transform"
        />

        {/* Subtle Specular Sheen on Hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </motion.div>

      {caption && (
        <div className="mt-2.5 flex items-center justify-between text-xs text-[#70747A] px-1">
          <span className="font-serif italic">{caption}</span>
          <span className="text-[10px] uppercase tracking-widest text-[#C5A880]">Maison Éléa</span>
        </div>
      )}
    </div>
  );
};
