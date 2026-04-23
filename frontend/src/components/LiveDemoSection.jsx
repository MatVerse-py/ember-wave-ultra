import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEMO_SCENARIOS = [
  {
    id: 0,
    userQuery: 'Analyze Q3 operational bottlenecks across supply chain nodes.',
    blocks: [
      {
        id: 'risk',
        label: 'RISK MATRIX',
        color: '#2DF9FF',
        borderColor: 'border-[#2DF9FF]',
        textColor: 'text-[#2DF9FF]',
        bgColor: 'bg-[#2DF9FF]/5',
        summary: 'Critical threshold exceeded at nodes 7, 12, 19. Cascade probability at 73%.',
        lines: [
          'Node 07 — Throughput deficit: -34%',
          'Node 12 — Latency spike: +218ms avg',
          'Node 19 — Queue saturation: 94.7%',
          'Cross-node dependency risk: HIGH',
          'Estimated cascade window: 48–72h',
        ],
      },
      {
        id: 'forecast',
        label: 'FORECAST MODEL',
        color: '#23B0EE',
        borderColor: 'border-[#23B0EE]',
        textColor: 'text-[#23B0EE]',
        bgColor: 'bg-[#23B0EE]/5',
        summary: 'Predictive model indicates 89.3% confidence in Q4 degradation without intervention.',
        lines: [
          'Baseline trend: -2.1% per week',
          'Regression R² = 0.94',
          'Anomaly windows: Oct 14–18, Nov 3',
          'ARIMA forecast horizon: 90 days',
          'Confidence band: ±4.2%',
        ],
      },
      {
        id: 'efficiency',
        label: 'EFFICIENCY AUDIT',
        color: '#7FFFD4',
        borderColor: 'border-[#7FFFD4]',
        textColor: 'text-[#7FFFD4]',
        bgColor: 'bg-[#7FFFD4]/5',
        summary: 'Three process segments operating below 60% optimal throughput benchmark.',
        lines: [
          'Segment A utilization: 57.2%',
          'Segment C idle cycles: 31.4%',
          'Redundant handoffs detected: 8',
          'Manual override events: 24 in 30d',
          'Automation gap score: 6.8 / 10',
        ],
      },
      {
        id: 'action',
        label: 'ACTION VECTOR',
        color: '#FF6B6B',
        borderColor: 'border-[#FF6B6B]',
        textColor: 'text-[#FF6B6B]',
        bgColor: 'bg-[#FF6B6B]/5',
        summary: 'Immediate reallocation of Node 12 resources. Deploy failover protocol Delta-9.',
        lines: [
          'Priority 1: Reallocate Node 12 buffer',
          'Priority 2: Throttle Node 19 intake',
          'Deploy: Failover Protocol Delta-9',
          'Notify: OpsLead, SRE Team Alpha',
          'ETA resolution: 6–10 hours',
        ],
      },
    ],
  },
  {
    id: 1,
    userQuery: 'Identify anomaly patterns in real-time transaction processing streams.',
    blocks: [
      {
        id: 'risk',
        label: 'RISK MATRIX',
        color: '#2DF9FF',
        borderColor: 'border-[#2DF9FF]',
        textColor: 'text-[#2DF9FF]',
        bgColor: 'bg-[#2DF9FF]/5',
        summary: 'Sigma-5 anomaly cluster detected in Stream B. Fraud vector probability: 81%.',
        lines: [
          'Stream B — Sigma deviation: 5.3σ',
          'Anomaly frequency: 1 per 340ms',
          'Cluster density: 12 events / sec',
          'False positive rate: 3.1%',
          'Threat classification: HIGH',
        ],
      },
      {
        id: 'forecast',
        label: 'FORECAST MODEL',
        color: '#23B0EE',
        borderColor: 'border-[#23B0EE]',
        textColor: 'text-[#23B0EE]',
        bgColor: 'bg-[#23B0EE]/5',
        summary: 'Pattern recurrence model predicts next burst event within 14-minute window.',
        lines: [
          'Next burst ETA: T+14 min (±3min)',
          'Recurrence interval: 47 min avg',
          'Pattern similarity score: 96.7%',
          'Historical matches: 7 incidents',
          'Model precision: 91.2%',
        ],
      },
      {
        id: 'efficiency',
        label: 'EFFICIENCY AUDIT',
        color: '#7FFFD4',
        borderColor: 'border-[#7FFFD4]',
        textColor: 'text-[#7FFFD4]',
        bgColor: 'bg-[#7FFFD4]/5',
        summary: 'Detection pipeline latency 340ms above SLA. 2 rule engines below threshold.',
        lines: [
          'Detection latency: 780ms (SLA: 440ms)',
          'Rule Engine #3 accuracy: 61.3%',
          'Rule Engine #7 accuracy: 58.9%',
          'Missed events last 1h: 17',
          'Pipeline backpressure: CRITICAL',
        ],
      },
      {
        id: 'action',
        label: 'ACTION VECTOR',
        color: '#FF6B6B',
        borderColor: 'border-[#FF6B6B]',
        textColor: 'text-[#FF6B6B]',
        bgColor: 'bg-[#FF6B6B]/5',
        summary: 'Isolate Stream B. Trigger adaptive filter recalibration. Alert SOC team.',
        lines: [
          'Priority 1: Isolate Stream B traffic',
          'Priority 2: Recalibrate Engines 3 & 7',
          'Trigger: Adaptive Filter Protocol',
          'Escalate: SOC Level-2 immediately',
          'ETA containment: 3–5 hours',
        ],
      },
    ],
  },
  {
    id: 2,
    userQuery: 'Evaluate system resilience under projected peak load conditions next quarter.',
    blocks: [
      {
        id: 'risk',
        label: 'RISK MATRIX',
        color: '#2DF9FF',
        borderColor: 'border-[#2DF9FF]',
        textColor: 'text-[#2DF9FF]',
        bgColor: 'bg-[#2DF9FF]/5',
        summary: 'System fails projected load at 2.4× baseline. Failure onset: 78% capacity.',
        lines: [
          'Projected peak: 2.4× Q3 baseline',
          'Failure onset threshold: 78%',
          'Critical services at risk: 4 of 11',
          'Database I/O bottleneck: SEVERE',
          'SLA breach probability: 67%',
        ],
      },
      {
        id: 'forecast',
        label: 'FORECAST MODEL',
        color: '#23B0EE',
        borderColor: 'border-[#23B0EE]',
        textColor: 'text-[#23B0EE]',
        bgColor: 'bg-[#23B0EE]/5',
        summary: 'Load trajectory peaks Dec 18–22. Prepare infrastructure 21 days prior.',
        lines: [
          'Peak window: Dec 18 – Dec 22',
          'Ramp start: Dec 10 (est.)',
          'Required capacity buffer: +65%',
          'Scaling lead time needed: 21 days',
          'Cost overrun risk if delayed: +$340K',
        ],
      },
      {
        id: 'efficiency',
        label: 'EFFICIENCY AUDIT',
        color: '#7FFFD4',
        borderColor: 'border-[#7FFFD4]',
        textColor: 'text-[#7FFFD4]',
        bgColor: 'bg-[#7FFFD4]/5',
        summary: 'Cache hit rate at 43% — far below 80% target. Memory allocation inefficient.',
        lines: [
          'Cache hit rate: 43% (target: 80%)',
          'Memory alloc waste: 28.6%',
          'Idle compute cycles: 19.3%',
          'Connection pool exhaustion: T–8h',
          'Query optimization gap: 41 slow queries',
        ],
      },
      {
        id: 'action',
        label: 'ACTION VECTOR',
        color: '#FF6B6B',
        borderColor: 'border-[#FF6B6B]',
        textColor: 'text-[#FF6B6B]',
        bgColor: 'bg-[#FF6B6B]/5',
        summary: 'Initiate horizontal scaling plan. Optimize cache layer. Begin load testing by Nov 27.',
        lines: [
          'Priority 1: Horizontal scale +65% capacity',
          'Priority 2: Rebuild cache eviction policy',
          'Priority 3: Optimize 41 slow queries',
          'Begin load testing: Nov 27',
          'Go/No-go review: Dec 8',
        ],
      },
    ],
  },
];

function AnalysisBlock({ block, index }) {
  const blockVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={blockVariants}
      initial="hidden"
      animate="visible"
      className={`flex-1 min-w-0 border-t-2 ${block.borderColor} ${block.bgColor} p-5 flex flex-col gap-3`}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-none"
          style={{ backgroundColor: block.color }}
        />
        <span
          className={`font-anton text-xs tracking-[0.2em] uppercase ${block.textColor}`}
        >
          {block.label}
        </span>
      </div>
      <p className="font-mono text-xs text-white/70 leading-relaxed border-b border-white/10 pb-3">
        {block.summary}
      </p>
      <div className="flex flex-col gap-1.5">
        {block.lines.map((line, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className={`font-mono text-[10px] mt-0.5 ${block.textColor} opacity-60`}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-[11px] text-white/50 leading-relaxed">
              {line}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function LiveDemoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedQuery, setDisplayedQuery] = useState('');
  const [showBlocks, setShowBlocks] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const currentScenario = DEMO_SCENARIOS[activeIndex];

  useEffect(() => {
    let typingTimeout = null;
    let blocksTimeout = null;

    setShowBlocks(false);
    setDisplayedQuery('');
    setIsTyping(true);

    const query = currentScenario.userQuery;
    let charIndex = 0;

    const typeChar = () => {
      if (charIndex <= query.length) {
        setDisplayedQuery(query.slice(0, charIndex));
        charIndex++;
        typingTimeout = setTimeout(typeChar, 28);
      } else {
        setIsTyping(false);
        blocksTimeout = setTimeout(() => setShowBlocks(true), 300);
      }
    };

    typingTimeout = setTimeout(typeChar, 400);

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(blocksTimeout);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEMO_SCENARIOS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleScenarioSelect = (index) => {
    setIsAutoPlaying(false);
    setActiveIndex(index);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  };

  const blocksContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const ActivityIcon = Icons?.Activity || Icons.HelpCircle;
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;
  const RotateCcwIcon = Icons?.RotateCcw || Icons.HelpCircle;

  return (
    <section
      id="live-demo"
      className="relative w-full bg-[#0E1B23] overflow-hidden py-24 px-6 md:px-10"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,249,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(45,249,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#23B0EE]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[#2DF9FF]/3 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 border border-[#2DF9FF]/30 bg-[#2DF9FF]/5 px-4 py-2 mb-8">
            <ZapIcon size={12} className="text-[#2DF9FF]" />
            <span className="font-mono text-[11px] tracking-[0.25em] text-[#2DF9FF] uppercase">
              Interactive Preview
            </span>
          </div>
          <h2 className="font-anton text-[clamp(3rem,8vw,7rem)] uppercase leading-none tracking-wide text-white">
            <span className="relative inline-block">
              <span className="relative z-10" style={{ textShadow: '0 0 40px rgba(45,249,255,0.4), 0 0 80px rgba(35,176,238,0.2)' }}>
                LIVE
              </span>
            </span>
            {' '}
            <span className="text-[#2DF9FF]" style={{ textShadow: '0 0 40px rgba(45,249,255,0.6), 0 0 80px rgba(45,249,255,0.3)' }}>
              DEMO
            </span>
          </h2>
          <p className="font-mono text-sm text-white/40 tracking-[0.15em] mt-4 uppercase">
            Cassandra Operational Intelligence — Response Engine v2.4
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-3 mb-10">
          {DEMO_SCENARIOS.map((scenario, i) => (
            <button
              key={scenario.id}
              onClick={() => handleScenarioSelect(i)}
              aria-label={`Demo scenario ${i + 1}`}
              className={`relative h-1 transition-all duration-500 ${
                i === activeIndex ? 'w-12 bg-[#2DF9FF]' : 'w-6 bg-white/20 hover:bg-white/40'
              }`}
            >
              {i === activeIndex && isAutoPlaying && (
                <motion.span
                  className="absolute inset-0 bg-[#2DF9FF]/50"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 7, ease: 'linear' }}
                />
              )}
            </button>
          ))}
          {!isAutoPlaying && (
            <button
              onClick={() => setIsAutoPlaying(true)}
              aria-label="Resume auto-play"
              className="ml-2 text-white/30 hover:text-[#2DF9FF] transition-colors duration-300"
            >
              <RotateCcwIcon size={14} />
            </button>
          )}
        </div>

        <motion.div
          key={activeIndex}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <div
            className="relative border border-white/10 bg-white/[0.03] backdrop-blur-md"
            style={{
              boxShadow:
                '0 0 0 1px rgba(45,249,255,0.08), 0 32px 80px rgba(0,0,0,0.6), 0 0 60px rgba(45,249,255,0.06)',
            }}
          >
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF6B6B]/60" />
                <span className="w-3 h-3 rounded-full bg-[#FFD93D]/60" />
                <span className="w-3 h-3 rounded-full bg-[#7FFFD4]/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white/5 border border-white/10 px-4 py-1.5 flex items-center gap-2">
                  <ActivityIcon size={11} className="text-[#2DF9FF]" />
                  <span className="font-mono text-[11px] text-white/30 tracking-wider">
                    cassandra.ai / analysis-engine / live
                  </span>
                  <span className="ml-auto flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4] animate-pulse" />
                    <span className="font-mono text-[10px] text-[#7FFFD4]/70">ACTIVE</span>
                  </span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-white/20 tracking-widest">CASSANDRA v2.4</span>
            </div>

            <div className="p-8 md:p-10">
              <div className="flex items-start gap-4 mb-8">
                <div className="flex-shrink-0 w-8 h-8 border border-white/20 bg-white/5 flex items-center justify-center">
                  <span className="font-mono text-[10px] text-white/40">YOU</span>
                </div>
                <div className="flex-1 bg-[#23B0EE]/10 border border-[#23B0EE]/20 p-4">
                  <p className="font-mono text-sm text-white/80 leading-relaxed min-h-[1.5em]">
                    {displayedQuery}
                    {isTyping && (
                      <span className="inline-block w-0.5 h-4 bg-[#2DF9FF] ml-0.5 animate-pulse" />
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 border border-[#2DF9FF]/40 bg-[#2DF9FF]/10 flex items-center justify-center">
                  <span className="font-mono text-[10px] text-[#2DF9FF]">AI</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                      Cassandra Analysis Response
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="font-mono text-[10px] text-[#2DF9FF]/50">
                      4-BLOCK FORMAT
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {showBlocks && (
                      <motion.div
                        key={`blocks-${activeIndex}`}
                        variants={blocksContainerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
                      >
                        {currentScenario.blocks.map((block, i) => (
                          <AnalysisBlock key={block.id} block={block} index={i} />
                        ))}
                      </motion.div>
                    )}
                    {!showBlocks && !isTyping && (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3 py-8"
                      >
                        <span className="font-mono text-xs text-white/30 tracking-widest">
                          PROCESSING
                        </span>
                        <span className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.span
                              key={i}
                              className="w-1 h-1 bg-[#2DF9FF] block"
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                            />
                          ))}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-8 md:px-10 py-4 border-t border-white/10 bg-white/[0.01]">
              <div className="flex items-center gap-4">
                {['RISK', 'FORECAST', 'EFFICIENCY', 'ACTION'].map((label) => (
                  <span key={label} className="font-mono text-[9px] text-white/20 tracking-[0.2em] hidden sm:inline">
                    {label}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] text-white/20">
                RESPONSE TIME: 1.2s · CONFIDENCE: 94.7%
              </span>
            </div>
          </div>

          <div className="absolute -inset-px border border-[#2DF9FF]/10 pointer-events-none" />
          <div className="absolute -bottom-3 left-8 right-8 h-3 bg-black/40 blur-md" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Request full access to Cassandra"
            className="group relative inline-flex items-center gap-3 border border-[#2DF9FF]/50 px-10 py-4 font-anton text-sm tracking-[0.2em] uppercase text-[#2DF9FF] bg-transparent transition-all duration-300 hover:bg-[#2DF9FF]/10 hover:border-[#2DF9FF]"
            style={{
              boxShadow: 'inset 0 0 0 0 rgba(45,249,255,0)',
            }}
          >
            <span className="relative z-10">Request Full Access</span>
            <ChevronRightIcon size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="absolute inset-0 border border-[#2DF9FF]/30 animate-ping" />
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="View Cassandra documentation"
            className="inline-flex items-center gap-2 px-8 py-4 font-mono text-xs tracking-[0.15em] uppercase text-white/40 hover:text-white/70 transition-colors duration-300 border border-transparent hover:border-white/10"
          >
            <Icons.FileText size={13} />
            <span>View Documentation</span>
          </motion.button>
        </motion.div>

        <div className="flex items-center justify-center gap-8 mt-12">
          {[
            { value: '< 1.5s', label: 'Avg Response' },
            { value: '99.97%', label: 'Uptime SLA' },
            { value: '94.7%', label: 'Avg Confidence' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-anton text-lg text-[#2DF9FF] tracking-wider">{stat.value}</div>
              <div className="font-mono text-[9px] text-white/30 tracking-[0.2em] uppercase mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
