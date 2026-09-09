import React from 'react';
import { motion } from 'motion/react';
import { MOTION_EASINGS } from '../../motion/tokens';

interface ArchitecturalDividerProps {
  className?: string;
  delay?: number;
}

export const ArchitecturalDivider: React.FC<ArchitecturalDividerProps> = ({
  className = '',
  delay = 0,
}) => {
  return (
    <div className={`w-full flex items-center justify-center py-6 ${className}`}>
      <svg
        width="180"
        height="24"
        viewBox="0 0 180 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C5A880]"
      >
        <motion.path
          d="M0 12 H70"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: MOTION_EASINGS.luxury }}
        />
        <motion.circle
          cx="90"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="0.8"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: delay + 0.3 }}
        />
        <motion.path
          d="M90 4 V20"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: delay + 0.4 }}
        />
        <motion.path
          d="M110 12 H180"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: MOTION_EASINGS.luxury }}
        />
      </svg>
    </div>
  );
};

interface ArchitecturalEmblemProps {
  className?: string;
  size?: number;
}

export const ArchitecturalEmblem: React.FC<ArchitecturalEmblemProps> = ({
  className = '',
  size = 64,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#C5A880] ${className}`}
    >
      {/* Outer elegant arch */}
      <motion.path
        d="M20 90 V45 C20 25 35 10 50 10 C65 10 80 25 80 45 V90"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: MOTION_EASINGS.luxury }}
      />
      {/* Inner concentric arch */}
      <motion.path
        d="M32 90 V50 C32 38 40 28 50 28 C60 28 68 38 68 50 V90"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2, ease: MOTION_EASINGS.luxury }}
      />
      {/* Center stylized lagoon sunburst */}
      <motion.circle
        cx="50"
        cy="45"
        r="6"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
      />
      {/* Horizontal base ground line */}
      <motion.line
        x1="10"
        y1="90"
        x2="90"
        y2="90"
        stroke="currentColor"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
    </svg>
  );
};
