import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header({ onCTAClick }) {
  const [ripples, setRipples] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);
    if (onCTAClick) onCTAClick();
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E1B23]/95 backdrop-blur-md border-b border-[#23B0EE]/10'
          : 'bg-[#0E1B23]'
      }`}
    >
      <div className="w-full flex items-center justify-between px-8 md:px-[32px]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span
            className="font-anton uppercase text-2xl md:text-3xl tracking-widest text-white select-none"
            style={{}}
          >
            <span className="text-[#2DF9FF] drop-shadow-[0_0_12px_#2DF9FF] drop-shadow-[0_0_24px_#23B0EE]">C</span>
            <span className="text-white drop-shadow-[0_0_8px_rgba(45,249,255,0.3)]">ASSANDRA</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 border border-[#2DF9FF]/30 text-[#2DF9FF] text-[9px] font-mono uppercase tracking-[0.2em] leading-none">
            <span className="w-1 h-1 rounded-full bg-[#2DF9FF] animate-pulse inline-block" />
            LIVE
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="flex items-center gap-6"
        >
          <nav className="hidden md:flex items-center gap-8">
            {['Analysis', 'Capabilities', 'Docs'].map((item, i) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.07, ease: 'easeOut', duration: 0.5 }}
                className="relative font-mono text-xs uppercase tracking-[0.15em] text-gray-400 hover:text-[#2DF9FF] transition-colors duration-200 group"
              >
                {item}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2DF9FF] group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </nav>

          <motion.button
            onClick={handleRipple}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden flex items-center gap-2 px-5 py-2 rounded-full bg-transparent border border-[#2DF9FF] text-[#2DF9FF] font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#2DF9FF]/10 hover:shadow-[0_0_20px_rgba(45,249,255,0.35)] transition-all duration-300 select-none"
          >
            <AnimatePresence>
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ scale: 0, opacity: 0.6, width: 8, height: 8, borderRadius: '50%', position: 'absolute', left: ripple.x - 4, top: ripple.y - 4 }}
                  animate={{ scale: 20, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="bg-[#2DF9FF] pointer-events-none"
                />
              ))}
            </AnimatePresence>
            <Icons.Send size={12} className="shrink-0" />
            <span className="hidden sm:inline">Envie o próximo artefato</span>
            <span className="sm:hidden">Enviar</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.header>
  );
}
