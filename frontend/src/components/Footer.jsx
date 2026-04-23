import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ];

  return (
    <footer className="w-full bg-[#0E1B23] border-t border-white/10 z-40 relative">
      <div className="max-w-[1380px] mx-auto px-10 h-12 flex items-center justify-between">
        <motion.a
          href="/"
          className="font-anton text-sm tracking-widest text-white/90 uppercase select-none"
          whileHover={{ color: '#2DF9FF', textShadow: '0 0 10px rgba(45,249,255,0.6)' }}
          transition={{ duration: 0.2 }}
        >
          CASSANDRA
        </motion.a>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="font-mono text-xs text-white/75 uppercase tracking-widest relative group"
              whileHover={{ color: '#2DF9FF' }}
              transition={{ duration: 0.15 }}
            >
              {link.label}
              <motion.span
                className="absolute -bottom-0.5 left-0 h-px bg-[#2DF9FF] w-0 group-hover:w-full"
                transition={{ duration: 0.25, ease: 'easeOut' }}
                whileHover={{ width: '100%' }}
              />
            </motion.a>
          ))}

          <span className="font-mono text-xs text-white/50 tracking-widest select-none">
            &copy; {currentYear} CASSANDRA AI. ALL RIGHTS RESERVED.
          </span>
        </div>
      </div>
    </footer>
  );
}