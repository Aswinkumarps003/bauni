import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { APP_CONTENT } from '../constants';
import { ArrowDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    // Initial confetti burst
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      if (!isMounted.current) return;

      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.5 },
        colors: ['#ffe4e1', '#ffdab9', '#e0ffff']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.5 },
        colors: ['#ffe4e1', '#ffdab9', '#e0ffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    return () => {
      isMounted.current = false;
    };
  }, []);

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.5, y: 0.6 }
    });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center p-4 md:p-6 z-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="mb-4 md:mb-6"
      >
        <span className="inline-block px-3 py-1 md:px-4 md:py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white text-rose-500 font-bold mb-2 md:mb-4 shadow-sm text-sm md:text-base">
          {APP_CONTENT.hero.date} 🎉
        </span>
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gray-800 mb-4 md:mb-6 drop-shadow-sm leading-tight"
        onClick={triggerCelebration}
      >
        Happy Birthday <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500 cursor-pointer hover:scale-105 transition-transform inline-block">
          Baunii!
        </span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-base sm:text-lg md:text-2xl text-gray-600 max-w-2xl font-sans px-2"
      >
        {APP_CONTENT.hero.subtext}
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 flex flex-col items-center gap-1 md:gap-2 text-gray-400 animate-bounce"
      >
        <span className="text-[10px] md:text-sm uppercase tracking-widest">Scroll for surprises</span>
        <ArrowDown size={18} />
      </motion.div>

      <button 
        onClick={triggerCelebration}
        className="mt-6 md:mt-8 px-6 py-2.5 md:px-8 md:py-3 bg-white text-rose-500 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-rose-50 transition-all flex items-center gap-2 active:scale-95"
      >
        <Sparkles size={18} />
        Celebrate!
      </button>
    </section>
  );
};

export default Hero;