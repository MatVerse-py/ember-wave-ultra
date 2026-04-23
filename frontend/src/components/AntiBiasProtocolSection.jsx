import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const PROTOCOL_BLOCKS = [
  {
    id: 'fato',
    label: 'FATO',
    caption: 'VERIFIED FACTUAL INPUT — RAW DATA LAYER',
    shade: 'bg-[#0E1B23]',
    border: 'border-[#1A3A4A]',
    accent: '#23B0EE',
    index: 0,
  },
  {
    id: 'inferencia',
    label: 'INFERÊNCIA',
    caption: 'PROBABILISTIC CHAIN — WEIGHTED SIGNAL',
    shade: 'bg-[#0A1F2E]',
    border: 'border-[#1E4060]',
    accent: '#2DF9FF',
    index: 1,
  },
  {
    id: 'hipotese',
    label: 'HIPÓTESE',
    caption: 'STRUCTURAL ASSUMPTION — TESTABLE CLAIM',
    shade: 'bg-[#071824]',
    border: 'border-[#163450]',
    accent: '#23B0EE',
    index: 2,
  },
  {
    id: 'nao-encontrei',
    label: 'NÃO ENCONTREI EVIDÊNCIA',
    caption: 'NULL RESULT — ABSENCE OF SIGNAL LOGGED',
    shade: 'bg-[#050F1A]',
    border: 'border-[#0E2A3A]',
    accent: '#2DF9FF',
    index: 3,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const headlineVariants = {
  hidden: { opacity: 0, y: 40, skewY: 2 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
};

const blockVariants = {
  hidden: { opacity: 0, y: 60, scaleY: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
};

function ProtocolBlock({ block }) {
  const ShieldIcon = Icons?.Shield || Icons.HelpCircle;

  return (
    <motion.div
      variants={blockVariants}
      whileHover={{
        scale: 1.015,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className={`relative flex flex-col justify-between ${
        block.shade
      } border-2 ${block.border} overflow-hidden group cursor-default`}
      style={{}}
      aria-label={`Protocol block: ${block.label}`}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: block.index * 0.12 }}
        style={{ transformOrigin: 'left', backgroundColor: block.accent }}
        className="absolute top-0 left-0 right-0 h-px opacity-80"
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 40px 0 ${block.accent}18`,
          border: `2px solid ${block.accent}40`,
        }}
      />

      <div className="relative z-10 p-8 md:p-10 flex flex-col gap-6 h-full">
        <div className="flex items-start justify-between gap-4">
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: block.index * 0.4,
            }}
            className="w-2 h-2 rounded-none mt-1 flex-shrink-0"
            style={{ backgroundColor: block.accent }}
            aria-hidden="true"
          />
          <span
            className="text-[10px] font-mono tracking-[0.25em] uppercase opacity-40 text-white text-right"
            aria-hidden="true"
          >
            PROTO-{String(block.index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h3
            className="font-['Bebas_Neue',Anton,sans-serif] text-3xl md:text-4xl lg:text-5xl uppercase tracking-widest leading-none text-white group-hover:text-opacity-90 transition-all duration-300"
            style={{ letterSpacing: '0.12em' }}
          >
            {block.label}
          </h3>
        </div>

        <div className="flex items-center gap-3 border-t border-white/5 pt-5">
          <ShieldIcon
            size={12}
            className="flex-shrink-0 opacity-30"
            style={{ color: block.accent }}
            aria-hidden="true"
          />
          <span
            className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.22em] leading-tight"
            style={{ color: block.accent, opacity: 0.55 }}
          >
            {block.caption}
          </span>
        </div>
      </div>

      <motion.div
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{ transformOrigin: 'bottom', backgroundColor: block.accent }}
        className="absolute bottom-0 left-0 right-0 h-px opacity-60"
      />
    </motion.div>
  );
}

function AntiBiasProtocolSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });

  const ActivityIcon = Icons?.Activity || Icons.HelpCircle;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0E1B23] overflow-hidden py-12"
      aria-labelledby="anti-bias-headline"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 39px, #23B0EE 39px, #23B0EE 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, #23B0EE 39px, #23B0EE 40px)',
        }}
        aria-hidden="true"
      />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, #23B0EE 30%, #2DF9FF 50%, #23B0EE 70%, transparent)',
          opacity: 0.5,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, #23B0EE 30%, #2DF9FF 50%, #23B0EE 70%, transparent)',
          opacity: 0.3,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col gap-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-b-2 border-white/5 pb-10">
            <motion.div variants={headlineVariants} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ActivityIcon
                  size={14}
                  style={{ color: '#2DF9FF' }}
                  className="opacity-80"
                  aria-hidden="true"
                />
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: '#2DF9FF', opacity: 0.7 }}
                >
                  CASSANDRA / ANTI-BIAS PROTOCOL
                </span>
              </div>

              <h2
                id="anti-bias-headline"
                className="font-['Bebas_Neue',Anton,sans-serif] text-5xl md:text-6xl lg:text-7xl xl:text-8xl uppercase tracking-widest leading-none text-white"
                style={{ letterSpacing: '0.08em' }}
              >
                ZERO
                <br />
                <span style={{ color: '#23B0EE' }}>EPISTEMIC</span>
                <br />
                DRIFT
              </h2>
            </motion.div>

            <motion.div
              variants={headlineVariants}
              className="flex flex-col justify-end gap-5 md:pl-10 md:border-l-2 border-white/5"
            >
              <p
                className="font-mono text-xs md:text-sm uppercase tracking-[0.18em] leading-relaxed"
                style={{ color: '#8BA8B5' }}
              >
                CASSANDRA CLASSIFIES EVERY ANALYTICAL OUTPUT INTO ONE OF FOUR
                EPISTEMIC STATES — ELIMINATING AMBIGUITY AT THE SOURCE.
              </p>
              <div
                className="flex items-center gap-2"
                aria-hidden="true"
              >
                <div
                  className="h-px flex-1"
                  style={{ background: 'linear-gradient(90deg, #23B0EE, transparent)' }}
                />
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.3em]"
                  style={{ color: '#23B0EE', opacity: 0.5 }}
                >
                  PROTOCOL ACTIVE
                </span>
              </div>
            </motion.div>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5"
            role="list"
            aria-label="Anti-bias epistemic states"
          >
            {PROTOCOL_BLOCKS.map((block) => (
              <div key={block.id} role="listitem">
                <ProtocolBlock block={block} />
              </div>
            ))}
          </div>

          <motion.div
            variants={headlineVariants}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-white/5"
          >
            <span
              className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.28em]"
              style={{ color: '#8BA8B5', opacity: 0.45 }}
            >
              ALL OUTPUTS EPISTEMICALLY TAGGED — BIAS SURFACE AREA: ZERO
            </span>
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-none"
                style={{ backgroundColor: '#2DF9FF' }}
                aria-hidden="true"
              />
              <span
                className="font-mono text-[9px] uppercase tracking-[0.28em]"
                style={{ color: '#2DF9FF', opacity: 0.6 }}
              >
                SYSTEM ACTIVE
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default AntiBiasProtocolSection;
