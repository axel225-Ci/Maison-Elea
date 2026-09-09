import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION_EASINGS } from '../motion/tokens';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'drawing' | 'revealing' | 'exiting' | 'done'>('drawing');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if session has already seen the intro
    const hasSeenIntro = sessionStorage.getItem('maison_elea_intro_seen');
    if (hasSeenIntro) {
      onComplete();
      return;
    }

    // High precision progress counter
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 28);

    const revealTimer = setTimeout(() => {
      setStage('revealing');
    }, 700);

    const exitTimer = setTimeout(() => {
      setStage('exiting');
      sessionStorage.setItem('maison_elea_intro_seen', 'true');
    }, 2400);

    const doneTimer = setTimeout(() => {
      setStage('done');
      onComplete();
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(revealTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('maison_elea_intro_seen', 'true');
    setStage('done');
    onComplete();
  };

  if (stage === 'done') return null;

  const titleLetters = 'MAISON ÉLÉA'.split('');

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <div
          id="intro-loader"
          className="fixed inset-0 z-[10000] pointer-events-auto flex flex-col items-center justify-between p-8 sm:p-12 overflow-hidden selection:bg-transparent"
        >
          {/* Dual Split Cinematic Curtains (Left & Right panels) */}
          <motion.div
            initial={{ x: '0%' }}
            animate={stage === 'exiting' ? { x: '-100%' } : { x: '0%' }}
            transition={{ duration: 1.1, ease: MOTION_EASINGS.curtain }}
            className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#101214] border-r border-white/5 z-0"
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={stage === 'exiting' ? { x: '100%' } : { x: '0%' }}
            transition={{ duration: 1.1, ease: MOTION_EASINGS.curtain }}
            className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#101214] border-l border-white/5 z-0"
          />

          {/* Golden Center Aura */}
          <motion.div
            animate={stage === 'exiting' ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none z-10"
          />

          {/* Top Corner Metadata */}
          <motion.div
            animate={stage === 'exiting' ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full flex justify-between items-center text-[10px] uppercase tracking-[0.3em] text-[#DFCEB6]/60 font-mono z-20"
          >
            <span>Abidjan, Côte d’Ivoire</span>
            <button
              onClick={handleSkip}
              className="text-white/40 hover:text-[#C5A880] transition-colors uppercase tracking-[0.2em] cursor-pointer"
            >
              Passer l’intro ↗
            </button>
          </motion.div>

          {/* Center Stage: Vector Emblem & Split Letters */}
          <motion.div
            animate={
              stage === 'exiting'
                ? { opacity: 0, scale: 1.08, filter: 'blur(12px)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.8, ease: MOTION_EASINGS.luxury }}
            className="flex flex-col items-center text-center z-20 my-auto"
          >
            {/* SVG Emblem Drawing */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-8 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <motion.polygon
                  points="50,4 96,50 50,96 4,50"
                  fill="none"
                  stroke="#C5A880"
                  strokeWidth="1"
                  strokeOpacity="0.6"
                  initial={{ pathLength: 0, rotate: -45 }}
                  animate={{ pathLength: 1, rotate: 0 }}
                  transition={{ duration: 1.4, ease: MOTION_EASINGS.luxury }}
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill="none"
                  stroke="#DFCEB6"
                  strokeWidth="0.8"
                  strokeOpacity="0.4"
                  initial={{ pathLength: 0, scale: 0.7 }}
                  animate={{ pathLength: 1, scale: 1 }}
                  transition={{ duration: 1.6, delay: 0.2, ease: 'easeInOut' }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.7, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.4, ease: MOTION_EASINGS.luxury }}
                className="absolute inset-0 flex items-center justify-center font-serif text-2xl sm:text-3xl text-white tracking-widest"
              >
                M<span className="text-[#C5A880] font-light">É</span>
              </motion.div>
            </div>

            {/* Hotel Name Letter-by-Letter Blur-to-Sharp Reveal */}
            <div className="flex items-center justify-center space-x-1 sm:space-x-2">
              {titleLetters.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.6,
                    delay: 0.35 + i * 0.04,
                    ease: MOTION_EASINGS.luxury,
                  }}
                  className={`font-serif text-2xl sm:text-4xl md:text-5xl font-light tracking-[0.24em] text-white ${
                    char === ' ' ? 'w-3 sm:w-5' : ''
                  }`}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Star Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="flex items-center space-x-3 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#C5A880] font-medium mt-4"
            >
              <span>Hôtel 5 Étoiles</span>
              <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
              <span>Lagune Ébrié</span>
            </motion.div>

            {/* Requested Poetic Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="mt-4 font-serif italic text-sm sm:text-base text-white/70 tracking-wider"
            >
              « L’art de l’hospitalité ivoirienne. »
            </motion.p>
          </motion.div>

          {/* Bottom Progress Bar */}
          <motion.div
            animate={stage === 'exiting' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-xs space-y-3 z-20 flex flex-col items-center"
          >
            <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-[#C5A880]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
            <div className="flex justify-between w-full text-[10px] font-mono text-white/40">
              <span className="uppercase tracking-widest">Immersion</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
