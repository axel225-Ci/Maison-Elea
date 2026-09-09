import React from 'react';
import { motion, useInView } from 'motion/react';

interface AnimatedCounterProps {
  from?: number;
  to?: number;
  value?: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  value,
  duration = 2,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}) => {
  const targetValue = to !== undefined ? to : (value !== undefined ? value : 0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = React.useState<number>(from);

  React.useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Luxury ease-out expo curve: 1 - Math.pow(2, -10 * progress)
      const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = from + (targetValue - from) * easeOutProgress;
      
      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(targetValue);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, from, targetValue, duration]);

  const safeCount = typeof count === 'number' && !isNaN(count) ? count : targetValue;
  const formattedValue = decimals > 0 
    ? safeCount.toFixed(decimals).replace('.', ',')
    : Math.round(safeCount).toLocaleString('fr-FR');

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block font-mono ${className}`}
    >
      {prefix}
      {formattedValue}
      {suffix}
    </motion.span>
  );
};
