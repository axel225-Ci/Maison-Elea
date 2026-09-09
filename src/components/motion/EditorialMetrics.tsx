import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Award, Clock, Compass } from 'lucide-react';
import { AnimatedCounter } from '../AnimatedCounter';
import { ArchitecturalDivider } from './ArchitecturalSvg';
import { MOTION_EASINGS } from '../../motion/tokens';

interface MetricItem {
  number: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const METRICS: MetricItem[] = [
  {
    number: 35,
    suffix: '',
    label: 'Alcôves & Suites',
    sublabel: 'Chacune pensée comme un refuge architectural unique',
    icon: Compass,
  },
  {
    number: 1800,
    suffix: ' m²',
    label: 'Jardins & Lagune',
    sublabel: 'Végétation luxuriante, miroirs d’eau et quiétude',
    icon: Sparkles,
  },
  {
    number: 24,
    suffix: '/7',
    label: 'Service Majordome',
    sublabel: 'Une attention sur-mesure discrète et inconditionnelle',
    icon: Clock,
  },
  {
    number: 4.9,
    decimals: 1,
    suffix: ' / 5',
    label: 'Indice d’Excellence',
    sublabel: 'Plébiscité par nos hôtes pour son hospitalité d’exception',
    icon: Award,
  },
];

export const EditorialMetrics: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const driftX = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <section
      ref={containerRef}
      id="chiffres-cles"
      className="py-24 md:py-32 bg-[#FAF8F5] text-[#181B1E] border-y border-[#E7DFD5] relative overflow-hidden"
    >
      {/* Background Architectural Watermark */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 font-serif text-[18vw] text-black/[0.02] select-none pointer-events-none font-bold">
        ÉLÉA
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-sans font-medium block">
            Maison Éléa • En Chiffres
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#181B1E]">
            Une hospitalité forgée par la <span className="italic font-normal text-[#C5A880]">précision</span>.
          </h2>
          <ArchitecturalDivider />
        </div>

        {/* Metrics Grid with Horizontal Drift */}
        <motion.div
          style={{ x: driftX }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"
        >
          {METRICS.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.12,
                  ease: MOTION_EASINGS.luxury,
                }}
                className="p-8 rounded-2xl bg-white border border-[#E7DFD5] hover:border-[#C5A880] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.03)] group hover:shadow-[0_20px_45px_rgba(197,168,128,0.12)] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#C5A880]/80">0{idx + 1}</span>
                  <div className="w-9 h-9 rounded-full bg-[#FAF5EE] border border-[#E7DFD5] flex items-center justify-center text-[#C5A880] group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#181B1E] flex items-baseline">
                    {item.prefix}
                    <AnimatedCounter
                      to={item.number}
                      duration={2.2}
                      decimals={item.decimals || 0}
                    />
                    <span className="text-2xl sm:text-3xl text-[#C5A880] ml-1 font-sans">
                      {item.suffix}
                    </span>
                  </div>

                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#181B1E]">
                    {item.label}
                  </h3>

                  <p className="text-xs text-[#70747A] font-light leading-relaxed pt-1">
                    {item.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
