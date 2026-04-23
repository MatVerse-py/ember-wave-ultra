import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function CTASection({ onCTA }) {
  const ArrowRight = Icons?.ArrowRight || Icons.HelpCircle;
  const Zap = Icons?.Zap || Icons.HelpCircle;

  return (
    <section
      className="
        fixed bottom-0 left-0 right-0 z-40
        w-full h-12
        border-t-2 border-cyan-400
        bg-[#0E1B23]
        flex items-center justify-center
        md:static md:h-auto md:py-10 md:border-t-2 md:border-cyan-400
      "
      aria-label="Call to action"
    >
      <div
        className="
          w-full max-w-screen-xl mx-auto
          flex items-center justify-center
          px-6 md:px-10
          gap-6
        "
      >
        <motion.h2
          className="
            hidden md:block
            font-anton uppercase tracking-widest
            text-white text-2xl lg:text-4xl
            leading-none
            select-none
          "
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          Envie o próximo artefato
        </motion.h2>

        <motion.button
          onClick={onCTA}
          className="
            inline-flex items-center gap-2
            rounded-full
            bg-cyan-400
            text-[#0E1B23]
            font-anton uppercase tracking-widest
            text-sm md:text-base
            px-8 py-2 md:px-10 md:py-3
            shadow-[0_0_18px_2px_rgba(45,249,255,0.45)]
            border-2 border-cyan-400
            cursor-pointer
            transition-all duration-300
            hover:bg-transparent
            hover:text-cyan-400
            hover:shadow-[0_0_32px_6px_rgba(45,249,255,0.75)]
            focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0E1B23]
            active:scale-95
            whitespace-nowrap
          "
          aria-label="Submit next artifact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Zap size={16} strokeWidth={2.5} />
          <span>Enviar Artefato</span>
          <ArrowRight size={16} strokeWidth={2.5} />
        </motion.button>
      </div>
    </section>
  );
}

export default CTASection;
