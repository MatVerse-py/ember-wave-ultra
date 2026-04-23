import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useRef } from 'react';

const pillars = [
  {
    id: 1,
    heading: 'THREAT DETECTION',
    icon: 'ShieldAlert',
    description:
      'Real-time anomaly scanning across distributed endpoints. Cassandra flags deviations before they cascade into critical failure states.',
  },
  {
    id: 2,
    heading: 'FLOW ANALYSIS',
    icon: 'Activity',
    description:
      'Continuous stream processing of operational telemetry. Pattern recognition at nanosecond resolution across all data pipelines.',
  },
  {
    id: 3,
    heading: 'RISK MODELING',
    icon: 'BarChart2',
    description:
      'Probabilistic scenario mapping against live system states. Cassandra quantifies exposure vectors before they become incident reports.',
  },
  {
    id: 4,
    heading: 'INTEL SYNTHESIS',
    icon: 'Cpu',
    description:
      'Cross-domain signal fusion from heterogeneous sources. Unified intelligence layer delivering actionable operational context on demand.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: 'easeOut',
    },
  },
};

const labelVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

function NoiseBackground() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="noise-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.72"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise-filter)" />
    </svg>
  );
}

function PillarCard({ pillar, index }) {
  const IconComponent = Icons[pillar.icon] || Icons.HelpCircle;
  const cardRef = useRef(null);

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      whileHover="hovered"
      className="group relative flex flex-col gap-0 overflow-hidden border border-cyan-900 bg-white/[0.03] backdrop-blur-[14px] cursor-default"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-none opacity-0 transition-opacity duration-700"
        style={{}}
        variants={{
          hovered: { opacity: 1 },
        }}
      />

      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 border border-cyan-400/60" />
        <div className="absolute inset-0 shadow-[inset_0_0_32px_rgba(45,249,255,0.08)]" />
        <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-60" />
        <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-cyan-400 via-transparent to-transparent opacity-80" />
        <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent opacity-60" />
      </div>

      <div className="relative z-10 flex flex-col gap-6 p-8">
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs tracking-[0.35em] text-cyan-500/70 uppercase select-none">
            0{index + 1}
          </span>
          <div className="flex items-center justify-center w-10 h-10 border border-cyan-900 group-hover:border-cyan-400/60 bg-cyan-950/40 group-hover:bg-cyan-400/10 transition-all duration-700">
            <IconComponent
              className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-500"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <div className="w-full h-[1px] bg-gradient-to-r from-cyan-400/60 via-cyan-400/20 to-transparent group-hover:from-cyan-300/80 group-hover:via-cyan-400/40 transition-all duration-700" />

        <h3 className="font-anton text-2xl tracking-widest text-white group-hover:text-cyan-100 transition-colors duration-500 leading-none">
          {pillar.heading}
        </h3>

        <p className="font-['Bebas_Neue'] italic text-xs tracking-[0.12em] leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-500 uppercase">
          {pillar.description}
        </p>

        <div className="flex items-center gap-2 mt-auto pt-2">
          <div className="w-1.5 h-1.5 bg-cyan-400 group-hover:bg-cyan-300 group-hover:shadow-[0_0_8px_rgba(45,249,255,0.9)] transition-all duration-500" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-cyan-600 group-hover:text-cyan-400 transition-colors duration-500 uppercase">
            Active Module
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function FourPillarsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0E1B23] py-16"
    >
      <NoiseBackground />

      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{}}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-cyan-800/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="mb-14 flex flex-col gap-4"
        >
          <motion.div
            variants={labelVariants}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-[1px] bg-cyan-400" />
            <span className="font-mono text-xs tracking-[0.4em] text-cyan-400 uppercase">
              Core Capabilities
            </span>
          </motion.div>

          <motion.h2
            variants={labelVariants}
            className="font-anton text-5xl md:text-6xl tracking-widest text-white uppercase leading-none"
          >
            Four Pillars of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#2DF9FF]">
              Operational Intelligence
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cyan-900/20"
        >
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: 'easeOut' }}
          className="mt-10 flex items-center gap-4"
        >
          <div className="flex-1 h-[1px] bg-gradient-to-r from-cyan-900/80 to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.5em] text-cyan-800 uppercase">
            Cassandra v2.1 — Operational Layer Active
          </span>
          <div className="flex-1 h-[1px] bg-gradient-to-l from-cyan-900/80 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

export default FourPillarsSection;
