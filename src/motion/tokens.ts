/**
 * Maison Éléa - Motion Design System Tokens
 * Award-winning luxury editorial motion specifications
 */

export const MOTION_DURATIONS = {
  micro: 0.2,       // 200ms: micro-interactions, badge toggles
  ui: 0.45,         // 450ms: UI elements, modal overlays, dropdowns
  section: 0.9,     // 900ms: section entry, typography reveal
  cinematic: 1.8,   // 1800ms: hero reveals, curtain opening, full zooms
};

export const MOTION_EASINGS = {
  // Ultra-luxurious deceleration curve (Awwwards classic)
  luxury: [0.16, 1, 0.3, 1] as const,
  // Gentle camera movement curve
  camera: [0.25, 0.1, 0.25, 1] as const,
  // Dramatic curtain reveal
  curtain: [0.77, 0, 0.175, 1] as const,
  // Smooth symmetric ease
  fluid: [0.65, 0, 0.35, 1] as const,
  // Spring presets for physical interactions
  spring: {
    magnetic: { damping: 18, stiffness: 220, mass: 0.4 },
    cursor: { damping: 28, stiffness: 320, mass: 0.4 },
    cursorDot: { damping: 35, stiffness: 500, mass: 0.2 },
    panel: { damping: 30, stiffness: 250 },
  },
};

export const MOTION_VARIANTS = {
  // Blur-to-sharp text reveal
  blurReveal: {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.85,
        delay: i * 0.08,
        ease: MOTION_EASINGS.luxury,
      },
    }),
  },
  // Mask clip-path wipe for images
  clipWipe: {
    hidden: { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', scale: 1.15 },
    visible: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      scale: 1,
      transition: {
        duration: 1.2,
        ease: MOTION_EASINGS.luxury,
      },
    },
  },
  // Character / Word Stagger
  wordStagger: {
    hidden: { y: '110%', opacity: 0 },
    visible: (i: number = 0) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.75,
        delay: i * 0.06,
        ease: MOTION_EASINGS.luxury,
      },
    }),
  },
};
