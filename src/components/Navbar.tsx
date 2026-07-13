import { motion } from 'motion/react';
import { NAV_LINKS } from '../constants';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <a href="#" className="font-serif italic text-2xl tracking-tighter">KR</a>
      </div>

      <div className="flex gap-8 pointer-events-auto bg-black/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-xs uppercase tracking-widest font-medium opacity-60 hover:opacity-100 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="hidden md:block pointer-events-auto">
        <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Available for projects 2024</span>
      </div>
    </motion.nav>
  );
}
