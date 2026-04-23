import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import * as Icons from 'lucide-react';

const PolygonalGlare = () => (
  <svg
    className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
    viewBox="0 0 1380 700"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="glare1" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#2DF9FF" stopOpacity="0.07" />
        <stop offset="100%" stopColor="#0E1B23" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glare2" cx="20%" cy="70%" r="40%">
        <stop offset="0%" stopColor="#23B0EE" stopOpacity="0.09" />
        <stop offset="100%" stopColor="#0E1B23" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glare3" cx="80%" cy="20%" r="35%">
        <stop offset="0%" stopColor="#2DF9FF" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#0E1B23" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="gridLine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2DF9FF" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#2DF9FF" stopOpacity="0.01" />
      </linearGradient>
    </defs>

    <rect width="1380" height="700" fill="url(#glare1)" />
    <rect width="1380" height="700" fill="url(#glare2)" />
    <rect width="1380" height="700" fill="url(#glare3)" />

    <polygon points="690,80 820,260 690,320 560,260" fill="none" stroke="#2DF9FF" strokeWidth="0.6" strokeOpacity="0.18" />
    <polygon points="690,80 900,340 690,460 480,340" fill="none" stroke="#23B0EE" strokeWidth="0.4" strokeOpacity="0.12" />
    <polygon points="690,20 980,400 690,540 400,400" fill="none" stroke="#2DF9FF" strokeWidth="0.3" strokeOpacity="0.07" />
    <polygon points="100,600 300,200 500,580" fill="none" stroke="#23B0EE" strokeWidth="0.5" strokeOpacity="0.1" />
    <polygon points="1280,620 1100,180 900,600" fill="none" stroke="#2DF9FF" strokeWidth="0.5" strokeOpacity="0.1" />
    <polygon points="200,50 380,150 300,350 120,280" fill="none" stroke="#2DF9FF" strokeWidth="0.4" strokeOpacity="0.08" />
    <polygon points="1180,50 1300,180 1200,350 1060,250" fill="none" stroke="#2DF9FF" strokeWidth="0.4" strokeOpacity="0.08" />

    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
      <line
        key={`h${i}`}
        x1="0"
        y1={i * 70}
        x2="1380"
        y2={i * 70}
        stroke="#2DF9FF"
        strokeWidth="0.3"
        strokeOpacity="0.04"
      />
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => (
      <line
        key={`v${i}`}
        x1={i * 69}
        y1="0"
        x2={i * 69}
        y2="700"
        stroke="#2DF9FF"
        strokeWidth="0.3"
        strokeOpacity="0.04"
      />
    ))}

    <circle cx="690" cy="350" r="200" fill="none" stroke="#2DF9FF" strokeWidth="0.5" strokeOpacity="0.06" strokeDasharray="8 6" />
    <circle cx="690" cy="350" r="320" fill="none" stroke="#23B0EE" strokeWidth="0.3" strokeOpacity="0.05" strokeDasharray="4 10" />
  </svg>
);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
};

const glowPulseVariants = {
  initial: { textShadow: '0 0 0px #2DF9FF' },
  animate: {
    textShadow: [
      '0 0 10px #2DF9FF44',
      '0 0 40px #2DF9FFaa',
      '0 0 80px #2DF9FF66',
      '0 0 20px #2DF9FF44',
    ],
    transition: {
      duration: 3.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

function ActionButton({ children, primary, icon }) {
  const [hovered, setHovered] = useState(false);
  const IconComponent = Icons?.[icon] || Icons.ArrowRight;

  return (
    <motion.button
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={[
        'relative group flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-bold overflow-hidden cursor-pointer border-0 outline-none',
        primary
          ? 'bg-[#2DF9FF] text-[#0E1B23]'
          : 'bg-transparent text-[#2DF9FF] border border-[#2DF9FF]/40',
      ].join(' ')}
      aria-label={typeof children === 'string' ? children : 'action'}
    >
      {primary && (
        <motion.span
          className="absolute inset-0 bg-white/10"
          initial={{ x: '-100%' }}
          animate={{ x: hovered ? '100%' : '-100%' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      )}
      {!primary && (
        <motion.span
          className="absolute inset-0 bg-[#2DF9FF]/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}
      <span className="relative z-10 font-['Anton'] tracking-widest">{children}</span>
      <IconComponent size={16} className="relative z-10" />
    </motion.button>
  );
}

function AnimatedUnderlineLink({ children, href }) {
  return (
    <a
      href={href || '#'}
      className="relative inline-block text-[#23B0EE] text-xs tracking-[0.25em] uppercase font-semibold group"
      aria-label={typeof children === 'string' ? children : 'link'}
    >
      <span>{children}</span>
      <span
        className="
          absolute left-0 bottom-0 h-px w-0 bg-[#2DF9FF]
          transition-all duration-500 ease-out
          group-hover:w-full
        "
      />
    </a>
  );
}

const statItems = [
  { label: 'Ops Analyzed', value: '4.2B+' },
  { label: 'Accuracy', value: '99.7%' },
  { label: 'Avg Response', value: '<80ms' },
  { label: 'Enterprises', value: '340+' },
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0E1B23] py-24 px-10"
      aria-label="Cassandra AI Hero Section"
    >
      <PolygonalGlare />

      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#23B0EE]/20 to-transparent" />
        <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-transparent via-[#2DF9FF]/10 to-transparent" />
        <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-transparent via-[#2DF9FF]/10 to-transparent" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 flex flex-col items-center text-center max-w-screen-xl mx-auto w-full gap-0"
      >
        <motion.div variants={fadeUpVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#2DF9FF]/25 bg-[#2DF9FF]/5 text-[#2DF9FF] text-xs tracking-[0.3em] uppercase font-bold">
            <span className="inline-block w-1.5 h-1.5 bg-[#2DF9FF] animate-pulse" />
            AI Operational Intelligence — Live
          </span>
        </motion.div>

        <motion.div variants={fadeUpVariants}>
          <motion.h1
            variants={glowPulseVariants}
            initial="initial"
            animate="animate"
            className="font-['Anton'] text-[clamp(4rem,12vw,9rem)] leading-none tracking-tight text-[#2DF9FF] uppercase select-none"
          >
            CASSANDRA
          </motion.h1>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="-mt-2 mb-8">
          <p className="font-['Bebas_Neue'] text-[clamp(1.1rem,3vw,2rem)] italic tracking-[0.25em] text-[#23B0EE] uppercase leading-tight">
            Operational Analysis. Redefined by AI.
          </p>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="max-w-2xl mb-12">
          <p className="text-[#8AA8B8] text-base md:text-lg leading-relaxed tracking-wide font-['Anton'] font-normal" style={undefined}>
            Real-time intelligence across your entire operational stack.
            Cassandra ingests, correlates, and surfaces decisive insight
            before risk becomes reality.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="relative flex flex-col sm:flex-row items-center gap-4 mb-16 p-8 border border-[#2DF9FF]/10 bg-[#0E1B23]/60 backdrop-blur-sm"
        >
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#2DF9FF]/60" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#2DF9FF]/60" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#2DF9FF]/60" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#2DF9FF]/60" />
          <ActionButton primary icon="Zap">Request Demo</ActionButton>
          <ActionButton icon="ArrowRight">Explore Platform</ActionButton>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-0 border border-[#2DF9FF]/10 mb-14"
        >
          {statItems.map((stat, i) => (
            <div
              key={stat.label}
              className={[
                'flex flex-col items-center justify-center py-6 px-4',
                i < statItems.length - 1 ? 'border-r border-[#2DF9FF]/10' : '',
              ].join(' ')}
            >
              <span className="font-['Anton'] text-2xl md:text-3xl text-[#2DF9FF] leading-none tracking-tight">
                {stat.value}
              </span>
              <span className="mt-1 text-[10px] md:text-xs tracking-[0.2em] uppercase text-[#4A7A92] font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUpVariants} className="flex items-center gap-8">
          <AnimatedUnderlineLink href="#how-it-works">How It Works</AnimatedUnderlineLink>
          <span className="w-px h-4 bg-[#2DF9FF]/20" />
          <AnimatedUnderlineLink href="#case-studies">Case Studies</AnimatedUnderlineLink>
          <span className="w-px h-4 bg-[#2DF9FF]/20" />
          <AnimatedUnderlineLink href="#pricing">Pricing</AnimatedUnderlineLink>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ delay: 1.8, duration: 0.9, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <span className="text-[#2DF9FF]/40 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icons.ChevronDown size={18} className="text-[#2DF9FF]/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}