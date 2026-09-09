import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useVelocity } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<
    'default' | 'hover' | 'text' | 'view' | 'drag' | 'enter' | 'next' | 'hidden'
  >('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for fluid inertia
  const springConfig = { damping: 26, stiffness: 280, mass: 0.45 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Faster center dot
  const dotSpringConfig = { damping: 35, stiffness: 500, mass: 0.15 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  // Compute velocity for dynamic squash & stretch
  const velocityX = useVelocity(mouseX);
  const velocityY = useVelocity(mouseY);

  useEffect(() => {
    // Only enable on devices with fine pointer
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    setIsEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      const clickableEl = target.closest('button, a, input, select, textarea, [role="button"]');
      const imageEl = target.closest('img, [data-cursor-image]');

      if (cursorEl) {
        const text = cursorEl.getAttribute('data-cursor')?.toUpperCase() || '';
        setCursorText(text);

        if (text === 'VIEW' || text === 'VOIR' || text === 'DÉCOUVRIR') {
          setCursorVariant('view');
        } else if (text === 'DRAG' || text === 'DÉFILER' || text === 'SCROLL') {
          setCursorVariant('drag');
        } else if (text === 'ENTER' || text === 'RÉSERVER') {
          setCursorVariant('enter');
        } else if (text === 'NEXT' || text === 'SUIVANT') {
          setCursorVariant('next');
        } else {
          setCursorVariant('text');
        }
        return;
      }

      if (clickableEl) {
        setCursorText('');
        setCursorVariant('hover');
      } else if (imageEl) {
        setCursorText('VOIR');
        setCursorVariant('view');
      } else {
        setCursorText('');
        setCursorVariant('default');
      }
    };

    const handleMouseLeave = () => {
      setCursorVariant('hidden');
    };

    const handleMouseEnter = () => {
      setCursorVariant('default');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isEnabled) return null;

  const isExpanded = ['text', 'view', 'drag', 'enter', 'next'].includes(cursorVariant);

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Outer Spring Inertia Ring or Pill */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale:
            cursorVariant === 'hidden'
              ? 0
              : isExpanded
              ? 1
              : cursorVariant === 'hover'
              ? 1.7
              : 1,
          opacity: cursorVariant === 'hidden' ? 0 : 1,
          backgroundColor: isExpanded
            ? 'rgba(18, 20, 22, 0.95)'
            : cursorVariant === 'hover'
            ? 'rgba(197, 168, 128, 0.15)'
            : 'rgba(197, 168, 128, 0.05)',
          borderColor: isExpanded
            ? '#C5A880'
            : cursorVariant === 'hover'
            ? '#C5A880'
            : 'rgba(197, 168, 128, 0.45)',
          width:
            cursorVariant === 'drag'
              ? 96
              : isExpanded
              ? 84
              : cursorVariant === 'hover'
              ? 48
              : 36,
          height: isExpanded ? 84 : cursorVariant === 'hover' ? 48 : 36,
          borderRadius: cursorVariant === 'drag' ? '40px' : '9999px',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="fixed top-0 left-0 flex items-center justify-center border backdrop-blur-[2px] shadow-[0_4px_20px_rgba(0,0,0,0.15)] will-change-transform"
      >
        {/* Contextual Action Text */}
        {isExpanded && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-[10px] font-sans uppercase font-bold tracking-[0.2em] text-[#C5A880] select-none text-center px-2 flex items-center gap-1"
          >
            {cursorVariant === 'drag' ? (
              <>
                <span className="text-[9px]">‹</span>
                <span>{cursorText || 'DÉFILER'}</span>
                <span className="text-[9px]">›</span>
              </>
            ) : (
              cursorText || (cursorVariant === 'view' ? 'VOIR' : 'ENTRER')
            )}
          </motion.span>
        )}
      </motion.div>

      {/* Ultra-sharp Center Tracking Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isExpanded || cursorVariant === 'hover' ? 0 : 1,
          opacity: isExpanded || cursorVariant === 'hidden' ? 0 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C5A880] shadow-[0_0_8px_rgba(197,168,128,0.8)] will-change-transform"
      />
    </div>
  );
};
