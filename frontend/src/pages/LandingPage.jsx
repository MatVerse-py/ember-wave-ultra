import { useRef, useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FourPillarsSection from '../components/FourPillarsSection';
import AntiBiasProtocolSection from '../components/AntiBiasProtocolSection';
import LiveDemoSection from '../components/LiveDemoSection';
import MaturityModelSection from '../components/MaturityModelSection';
import Footer from '../components/Footer';

function CTASection({ onDemoClick }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef(null);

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
      ref={sectionRef}
      id="cta"
      className="relative w-full bg-[#060F15] overflow-hidden py-32 px-6 md:px-10"
      aria-labelledby="cta-headline"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.035]"
          style={undefined}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cta-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#2DF9FF" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#23B0EE]/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#2DF9FF]/[0.04] blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-[#23B0EE]/[0.07] blur-[80px]" />
      </div>

      <svg
        className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-10"
        width="320" height="320" viewBox="0 0 320 320"
        aria-hidden="true"
      >
        <polygon points="160,10 310,90 310,230 160,310 10,230 10,90" fill="none" stroke="#2DF9FF" strokeWidth="0.8" />
        <polygon points="160,40 280,110 280,210 160,280 40,210 40,110" fill="none" stroke="#23B0EE" strokeWidth="0.5" />
        <polygon points="160,70 250,130 250,190 160,250 70,190 70,130" fill="none" stroke="#2DF9FF" strokeWidth="0.3" />
      </svg>

      <svg
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-10"
        width="320" height="320" viewBox="0 0 320 320"
        aria-hidden="true"
      >
        <polygon points="160,10 310,90 310,230 160,310 10,230 10,90" fill="none" stroke="#2DF9FF" strokeWidth="0.8" />
        <polygon points="160,40 280,110 280,210 160,280 40,210 40,110" fill="none" stroke="#23B0EE" strokeWidth="0.5" />
        <polygon points="160,70 250,130 250,190 160,250 70,190 70,130" fill="none" stroke="#2DF9FF" strokeWidth="0.3" />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="flex flex-col items-center text-center gap-0">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="inline-block w-8 h-px bg-[#2DF9FF]/60" />
            <span className="font-mono text-[11px] tracking-[0.35em] uppercase text-[#2DF9FF]/70">
              Ready to Deploy
            </span>
            <span className="inline-block w-8 h-px bg-[#2DF9FF]/60" />
          </motion.div>

          <motion.h2
            id="cta-headline"
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
            className="font-['Anton'] text-[clamp(3.5rem,10vw,8rem)] uppercase leading-none tracking-tight text-white mb-0"
          >
            ACTIVATE
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.18 }}
            className="font-['Anton'] text-[clamp(3.5rem,10vw,8rem)] uppercase leading-none tracking-tight text-[#2DF9FF] mb-6"
            style={undefined}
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
                <p className="font-['Anton'] text-2xl tracking-widest uppercase text-[#2DF9FF]">
                  Request Received
                </p>
                <p className="font-mono text-xs text-white/40 tracking-[0.2em] uppercase">
                  Our team will contact you within 24 hours.
                </p>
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
                      aria-describedby={emailError ? 'email-error' : undefined}
                      className="w-full bg-transparent px-6 py-5 font-mono text-sm text-white placeholder-white/20 tracking-wider outline-none border-none focus:ring-0"
                    />
                    {focused && (
                      <motion.div
                        layoutId="input-glow"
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
                      <motion.span
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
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
                      id="email-error"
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

                <p className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase">
                  No credit card required. Enterprise SLA included.
                </p>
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
        </div>
      </div>
    </section>
  );
}

function StickyCtaBar({ onDemoClick }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-cta"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-6 py-3 border border-[#2DF9FF]/30 bg-[#0E1B23]/90 backdrop-blur-md shadow-[0_0_40px_rgba(45,249,255,0.12)]"
          role="complementary"
          aria-label="Sticky call to action bar"
        >
          <div className="flex items-center gap-2">
            <motion.span
              className="w-1.5 h-1.5 bg-[#2DF9FF] block"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono text-[11px] text-white/50 tracking-[0.2em] uppercase hidden sm:inline">
              Cassandra is live
            </span>
          </div>

          <div className="w-px h-4 bg-white/10" />

          <motion.button
            onClick={onDemoClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="See live demo"
            className="flex items-center gap-2 font-['Anton'] text-xs tracking-[0.2em] uppercase text-[#2DF9FF] hover:text-white transition-colors duration-200"
          >
            <Icons.Play size={12} />
            <span>See Demo</span>
          </motion.button>

          <div className="w-px h-4 bg-white/10" />

          <motion.a
            href="#cta"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Request access to Cassandra"
            className="flex items-center gap-2 px-4 py-1.5 bg-[#2DF9FF] text-[#0E1B23] font-['Anton'] text-xs tracking-[0.2em] uppercase hover:bg-[#2DF9FF]/90 transition-colors duration-200"
          >
            <span>Request Access</span>
          </motion.a>

          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss sticky bar"
            className="ml-1 text-white/20 hover:text-white/60 transition-colors duration-200"
          >
            <Icons.X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function LandingPage() {
  const demoRef = useRef(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToCta = () => {
    const ctaEl = document.getElementById('cta');
    if (ctaEl) ctaEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen bg-[#0E1B23] overflow-x-hidden">
      <Header onCTAClick={scrollToCta} />

      <main className="pt-16">
        <HeroSection />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/20 to-transparent" />

        <FourPillarsSection />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#23B0EE]/15 to-transparent" />

        <AntiBiasProtocolSection />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/15 to-transparent" />

        <div ref={demoRef}>
          <LiveDemoSection />
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#23B0EE]/15 to-transparent" />

        <MaturityModelSection />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#2DF9FF]/20 to-transparent" />

        <CTASection onDemoClick={scrollToDemo} />
      </main>

      <Footer />

      <StickyCtaBar onDemoClick={scrollToDemo} />
    </div>
  );
}
