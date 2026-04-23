import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const MATURITY_LEVELS = [
  {
    level: 0,
    label: 'AD HOC',
    title: 'NIVEL 0',
    description: 'REACTIVE OPERATIONS. NO STRUCTURE. DECISIONS DRIVEN BY CRISIS. ZERO VISIBILITY INTO PERFORMANCE PATTERNS.',
    sublabel: 'UNSTRUCTURED',
    color: 'gray',
  },
  {
    level: 1,
    label: 'AWARE',
    title: 'NIVEL 1',
    description: 'BASIC MONITORING IN PLACE. MANUAL REPORTING CYCLES. LIMITED PATTERN RECOGNITION. SILOED DATA SOURCES.',
    sublabel: 'FOUNDATIONAL',
    color: 'slate',
  },
  {
    level: 2,
    label: 'MANAGED',
    title: 'NIVEL 2',
    description: 'INTEGRATED DATA PIPELINES. AUTOMATED ALERTS. CASSANDRA BEGINS PATTERN MAPPING ACROSS OPERATIONAL VECTORS.',
    sublabel: 'INTEGRATED',
    color: 'cyan',
  },
  {
    level: 3,
    label: 'OPTIMIZED',
    title: 'NIVEL 3',
    description: 'FULL AI-DRIVEN FORESIGHT. PREDICTIVE INTELLIGENCE. AUTONOMOUS ANOMALY DETECTION. CASSANDRA OPERATES AT PEAK.',
    sublabel: 'AUTONOMOUS',
    color: 'neon',
  },
];

const HEX_CLIP = 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)';

function HexTile({ level, isSelected, isCompleted, onClick, index }) {
  const glowClass = isSelected
    ? 'shadow-[0_0_32px_8px_rgba(45,249,255,0.55)]'
    : isCompleted
    ? 'shadow-[0_0_12px_2px_rgba(45,249,255,0.18)]'
    : '';

  const borderColor = isSelected
    ? 'border-[#2DF9FF]'
    : isCompleted
    ? 'border-[#23B0EE]/60'
    : 'border-white/10';

  const bgColor = isSelected
    ? 'bg-[#2DF9FF]/10'
    : isCompleted
    ? 'bg-[#23B0EE]/5'
    : 'bg-white/[0.03]';

  const numberColor = isSelected
    ? 'text-[#2DF9FF]'
    : isCompleted
    ? 'text-[#23B0EE]'
    : 'text-white/30';

  return (
    <motion.button
      onClick={onClick}
      aria-label={`Select maturity level ${level.level}`}
      aria-pressed={isSelected}
      className={`relative flex flex-col items-center justify-center w-28 h-32 md:w-36 md:h-40 border-2 ${borderColor} ${bgColor} ${glowClass} cursor-pointer transition-all duration-300 focus:outline-none group`}
      style={{ clipPath: HEX_CLIP }}
      initial={{ opacity: 0, scale: 0.8, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.97 }}
    >
      <span
        className={`font-anton text-4xl md:text-5xl leading-none tracking-tight ${numberColor} transition-all duration-300 ${isSelected ? 'drop-shadow-[0_0_12px_rgba(45,249,255,0.9)]' : ''}`}
      >
        {level.level}
      </span>
      <span
        className={`font-anton text-[10px] md:text-xs tracking-[0.25em] mt-1 ${
          isSelected ? 'text-[#2DF9FF]' : isCompleted ? 'text-[#23B0EE]/70' : 'text-white/20'
        } transition-all duration-300`}
      >
        {level.label}
      </span>
      {isSelected && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: HEX_CLIP }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <div className="w-full h-full bg-[#2DF9FF]/10" />
        </motion.div>
      )}
    </motion.button>
  );
}

function ConnectorLine({ isActive, index }) {
  return (
    <div className="flex-1 flex items-center justify-center px-1 md:px-2 relative" aria-hidden="true">
      <div className="relative w-full h-[2px] overflow-hidden">
        <div className="absolute inset-0 bg-white/10" />
        <motion.div
          className="absolute inset-0 h-full"
          style={{
            background: isActive
              ? 'linear-gradient(90deg, #23B0EE, #2DF9FF)'
              : 'linear-gradient(90deg, #23B0EE20, #2DF9FF10)',
          }}
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0.2 }}
          transition={{ delay: index * 0.12 + 0.3, duration: 0.6, ease: 'easeOut' }}
        />
        {isActive && (
          <motion.div
            className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-transparent via-[#2DF9FF]/80 to-transparent"
            animate={{ x: ['-100%', '400%'] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut', delay: index * 0.3 }}
          />
        )}
      </div>
    </div>
  );
}

export default function MaturityModelSection() {
  const [selectedLevel, setSelectedLevel] = useState(3);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const activeLevel = MATURITY_LEVELS.find((l) => l.level === selectedLevel);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-10 bg-[#0E1B23] overflow-hidden"
      aria-labelledby="maturity-section-title"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(45,249,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(45,249,255,0.6) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#23B0EE]/5 blur-[120px]" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="font-anton text-xs tracking-[0.4em] text-[#2DF9FF] mb-4 uppercase">
            CASSANDRA INTELLIGENCE FRAMEWORK
          </p>
          <h2
            id="maturity-section-title"
            className="font-anton text-5xl md:text-7xl lg:text-8xl text-white leading-none tracking-tight uppercase"
          >
            OPERATIONAL
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#23B0EE] to-[#2DF9FF]">
              MATURITY MODEL
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="flex items-center justify-between w-full max-w-4xl mx-auto mb-16 md:mb-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        >
          {MATURITY_LEVELS.map((level, index) => (
            <>
              <HexTile
                key={level.level}
                level={level}
                isSelected={selectedLevel === level.level}
                isCompleted={level.level <= selectedLevel}
                onClick={() => setSelectedLevel(level.level)}
                index={index}
              />
              {index < MATURITY_LEVELS.length - 1 && (
                <ConnectorLine
                  key={`connector-${index}`}
                  isActive={index < selectedLevel}
                  index={index}
                />
              )}
            </>
          ))}
        </motion.div>

        <motion.div
          key={selectedLevel}
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div className="border border-[#2DF9FF]/20 bg-[#2DF9FF]/[0.04] p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-[2px] bg-gradient-to-r from-[#2DF9FF] to-transparent" aria-hidden="true" />
            <div className="absolute top-0 left-0 w-[2px] h-16 bg-gradient-to-b from-[#2DF9FF] to-transparent" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 w-24 h-[2px] bg-gradient-to-l from-[#2DF9FF]/40 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 w-[2px] h-16 bg-gradient-to-t from-[#2DF9FF]/40 to-transparent" aria-hidden="true" />

            <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
              <div className="flex-shrink-0">
                <span className="font-anton text-[#2DF9FF]/30 text-[80px] md:text-[100px] leading-none select-none">
                  {activeLevel?.level}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-anton text-xs tracking-[0.35em] text-[#23B0EE] uppercase">
                    {activeLevel?.title}
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-[#23B0EE]/40 to-transparent" aria-hidden="true" />
                  <span className="font-anton text-xs tracking-[0.3em] text-[#2DF9FF] uppercase">
                    {activeLevel?.sublabel}
                  </span>
                </div>
                <p
                  className="font-anton text-white/70 text-base md:text-lg leading-relaxed tracking-wide uppercase"
                >
                  {activeLevel?.description}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            {MATURITY_LEVELS.map((level) => (
              <button
                key={level.level}
                onClick={() => setSelectedLevel(level.level)}
                aria-label={`Go to level ${level.level}`}
                aria-pressed={selectedLevel === level.level}
                className={`flex-1 h-[3px] transition-all duration-300 focus:outline-none ${
                  level.level <= selectedLevel
                    ? 'bg-gradient-to-r from-[#23B0EE] to-[#2DF9FF]'
                    : 'bg-white/10'
                } ${selectedLevel === level.level ? 'shadow-[0_0_8px_2px_rgba(45,249,255,0.6)]' : ''}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px border border-white/10"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
        >
          {MATURITY_LEVELS.map((level) => (
            <button
              key={level.level}
              onClick={() => setSelectedLevel(level.level)}
              aria-label={`Select ${level.title}`}
              aria-pressed={selectedLevel === level.level}
              className={`group p-6 md:p-8 flex flex-col gap-3 text-left transition-all duration-300 focus:outline-none ${
                selectedLevel === level.level
                  ? 'bg-[#2DF9FF]/[0.07]'
                  : 'bg-[#0E1B23] hover:bg-white/[0.03]'
              }`}
            >
              <span
                className={`font-anton text-3xl md:text-4xl leading-none ${
                  selectedLevel === level.level
                    ? 'text-[#2DF9FF] drop-shadow-[0_0_10px_rgba(45,249,255,0.7)]'
                    : level.level <= selectedLevel
                    ? 'text-[#23B0EE]'
                    : 'text-white/20'
                } transition-all duration-300`}
              >
                {level.title}
              </span>
              <span
                className={`font-anton text-xs tracking-[0.3em] uppercase ${
                  selectedLevel === level.level
                    ? 'text-[#2DF9FF]'
                    : level.level <= selectedLevel
                    ? 'text-[#23B0EE]/60'
                    : 'text-white/20'
                } transition-all duration-300`}
              >
                {level.label}
              </span>
              <div
                className={`h-[1px] w-0 group-hover:w-full transition-all duration-500 ${
                  selectedLevel === level.level
                    ? 'w-full bg-gradient-to-r from-[#2DF9FF] to-transparent'
                    : 'bg-gradient-to-r from-[#23B0EE]/40 to-transparent'
                }`}
                aria-hidden="true"
              />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}