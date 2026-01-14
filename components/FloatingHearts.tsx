import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingElement } from '../types';

const EMOJIS = ['💖', '✨', '🌸', '🐱', '🎂', '🍡'];

const FloatingHearts: React.FC = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.85) { // Only spawn sometimes to avoid clutter
        const newElement: FloatingElement = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
          scale: Math.random() * 0.5 + 0.8,
          emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        };

        setElements((prev) => [...prev.slice(-15), newElement]); // Keep max 15
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Burst on click
      const newElements: FloatingElement[] = Array.from({ length: 5 }).map((_, i) => ({
        id: Date.now() + i,
        x: e.clientX + (Math.random() - 0.5) * 50,
        y: e.clientY + (Math.random() - 0.5) * 50,
        scale: Math.random() * 0.8 + 0.5,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      }));
      setElements((prev) => [...prev, ...newElements]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  // Cleanup old elements
  useEffect(() => {
    const interval = setInterval(() => {
      setElements((prev) => prev.filter((el) => Date.now() - el.id < 2000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {elements.map((el) => (
          <motion.div
            key={el.id}
            initial={{ opacity: 1, y: el.y, x: el.x, scale: 0 }}
            animate={{ opacity: 0, y: el.y - 100, scale: el.scale }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute text-2xl select-none"
          >
            {el.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingHearts;