import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-[80vw] h-[80vw] bg-brand/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[11px] uppercase tracking-[0.4em] mb-8 block opacity-50">UI/UX Designer & UI Developer</span>
        </motion.div>

        <motion.h1
          className="text-[12vw] md:text-[10vw] font-serif leading-[0.8] mb-8 tracking-tighter"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Digital <br />
          <span className="italic ml-[0.1em]">Collective</span>
        </motion.h1>

        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-8 mt-12 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="max-w-xs text-left text-sm leading-relaxed opacity-60">
            Crafting immersive digital architectures that harmonize aesthetic precision with human-centric functionality.
          </p>

          <div className="flex gap-4">
            <a href="#work" className="px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-white/90 transition-colors">
              Explore Work
            </a>
            <button className="px-8 py-4 border border-white/20 text-xs uppercase tracking-widest font-bold hover:bg-white/5 transition-colors">
              Play Reel
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-white/40" />
      </motion.div>
    </section>
  );
}
