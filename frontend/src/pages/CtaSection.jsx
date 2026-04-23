import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function CtaSection({ onDemoClick }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [focused, setFocused] = useState(false);

  const validateEmail = (val) => {
    if (!val) return 'Email is required.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) return 'Enter a valid email address.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1600);
  };

  const handleEmailChange = (e) => {
    setEmail(e.currentTarget.value);
    if (emailError) setEmailError(validateEmail(e.currentTarget.value));
  };

  return (
    <section
      id="cta"
      className="relative w-full bg-[#060F15] overflow-hidden py-32 px-6 md:px-10"
      aria-labelledby="cta-section-headline"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#23B0EE]/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#2DF9FF]/[0.04] blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-[#23B0EE]/[0.07] blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto flex flex-col items-center text-center gap-0">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="inline-block w-8 h-px bg-[#2DF9FF]/60" />
          <span className="font-mono text-[11px] tracking-[0.35em] uppercase text-[#2DF9FF]/70">Ready to Deploy</span>
          <span className="inline-block w-8 h-px bg-[#2DF9FF]/60" />
        </motion.div>

        <motion.h2
          id="cta-section-headline"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
          className="font-['Anton'] text-[clamp(3.5rem,10vw,8rem)] uppercase leading-none tracking-tight text-white"
        >
          ACTIVATE
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.18 }}
          className="font-['Anton'] text-[clamp(3.5rem,10vw,8rem)] uppercase leading-none tracking-tight text-[#2DF9FF] mb-6"
        >
          CASSANDRA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.28 }}
          className="font-mono text-sm md:text-base text-white/40 tracking-[0.18em] uppercase max-w-xl mb-14"
        >
          Enterprise-grade operational intelligence. Full deployment in under 48 hours.
        </motion.p>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col items-center gap-5"
            >
              <div className="w-16 h-16 border-2 border-[#2DF9FF] flex items-center justify-center">
                <Icons.Check size={28} className="text-[#2DF9FF]" />
              </div>
              <p className="font-['Anton'] text-2xl tracking-widest uppercase text-[#2DF9FF]">Request Received</p>
              <p className="font-mono text-xs text-white/40 tracking-[0.2em] uppercase">Our team will contact you within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.35 }}
              onSubmit={handleSubmit}
              className="w-full max-w-2xl flex flex-col gap-5"
              noValidate
            >
              <div className="relative flex flex-col sm:flex-row gap-0 border border-[#2DF9FF]/20">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#2DF9FF]/60" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#2DF9FF]/60" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#2DF9FF]/60" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#2DF9FF]/60" />
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="your@company.com"
                    aria-label="Work email address"
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? 'email-error-cta' : undefined}
                    className="w-full bg-transparent px-6 py-5 font-mono text-sm text-white placeholder-white/20 tracking-wider outline-none border-none focus:ring-0"
                  />
                  {focused && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none border border-[#2DF9FF]/40"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  className="relative overflow-hidden flex items-center justify-center gap-2 px-10 py-5 bg-[#2DF9FF] text-[#0E1B23] font-['Anton'] text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#2DF9FF]/90 disabled:opacity-60 disabled:cursor-not-allowed border-l border-[#2DF9FF]/40 sm:border-l"
                  aria-label="Submit demo request"
                >
                  {loading ? (
                    <motion.span className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <span className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1 h-1 bg-[#0E1B23] block"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 0.9, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        ))}
                      </span>
                      <span>Sending</span>
                    </motion.span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span>Request Access</span>
                      <Icons.ArrowRight size={15} />
                    </span>
                  )}
                </motion.button>
              </div>
              <AnimatePresence>
                {emailError && (
                  <motion.p
                    id="email-error-cta"
                    key="error"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="font-mono text-xs text-[#FF6B6B] tracking-[0.15em] uppercase text-left px-1"
                    role="alert"
                  >
                    {emailError}
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase">No credit card required. Enterprise SLA included.</p>
            </motion.form>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.5 }}
          className="mt-20 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-px border border-white/10"
        >
          {[
            { icon: 'Zap', label: 'Deploy', value: '< 48h' },
            { icon: 'Shield', label: 'Enterprise SLA', value: '99.97%' },
            { icon: 'Users', label: 'Active Enterprises', value: '340+' },
          ].map((item) => {
            const ItemIcon = Icons?.[item.icon] || Icons.HelpCircle;
            return (
              <div key={item.label} className="flex flex-col items-center justify-center gap-3 py-8 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300">
                <ItemIcon size={18} className="text-[#2DF9FF]/60" />
                <span className="font-['Anton'] text-2xl text-[#2DF9FF] tracking-wider">{item.value}</span>
                <span className="font-mono text-[10px] text-white/30 tracking-[0.25em] uppercase">{item.label}</span>
              </div>
            );
          })}
        </motion.div>

        {onDemoClick && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="mt-12"
          >
            <button
              onClick={onDemoClick}
              aria-label="Scroll to live demo"
              className="group flex items-center gap-2 font-mono text-xs tracking-[0.25em] uppercase text-white/30 hover:text-[#2DF9FF] transition-colors duration-300"
            >
              <span>View Live Demo</span>
              <Icons.ChevronDown size={14} className="group-hover:translate-y-1 transition-transform duration-300" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
