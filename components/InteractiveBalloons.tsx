import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Balloon {
  id: number;
  x: number;
  color: string;
  delay: number;
  speed: number;
}

const COLORS = [
  'bg-red-300', 'bg-blue-300', 'bg-green-300', 'bg-yellow-300', 
  'bg-purple-300', 'bg-pink-300', 'bg-orange-300'
];

const InteractiveBalloons: React.FC = () => {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  // Initial spawn - reduced count for mobile optimization
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 8 : 15;

    const spawnBalloons = () => {
      const newBalloons = Array.from({ length: count }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 90 + 5, // percentage, keep away from exact edges
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 8,
        speed: 15 + Math.random() * 10,
      }));
      setBalloons(newBalloons);
    };

    spawnBalloons();
  }, []);

  const popBalloon = (id: number) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    // Respawn one balloon after a while
    setTimeout(() => {
        setBalloons(prev => [
            ...prev,
            {
                id: Date.now(),
                x: Math.random() * 90 + 5,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                delay: 0,
                speed: 15 + Math.random() * 10,
            }
        ])
    }, 4000);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {balloons.map((balloon) => (
          <BalloonItem key={balloon.id} balloon={balloon} onPop={popBalloon} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const BalloonItem: React.FC<{ balloon: Balloon; onPop: (id: number) => void }> = ({ balloon, onPop }) => {
  return (
    <motion.div
      initial={{ y: '110vh', x: `${balloon.x}vw`, opacity: 0.9 }}
      animate={{ 
        y: '-30vh', 
        x: [`${balloon.x}vw`, `${balloon.x + (Math.random() * 6 - 3)}vw`] // Reduced sway for mobile
      }}
      transition={{ 
        y: { duration: balloon.speed, delay: balloon.delay, ease: 'linear', repeat: Infinity },
        x: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onPop(balloon.id);
      }}
      className="absolute cursor-pointer pointer-events-auto hover:scale-110 active:scale-125 transition-transform"
      style={{ left: 0 }} 
    >
      <div className={`w-12 h-16 md:w-16 md:h-20 ${balloon.color} rounded-t-full rounded-b-full shadow-lg relative opacity-90 backdrop-blur-sm border border-white/30`}>
        {/* Shine */}
        <div className="absolute top-2 left-2 md:top-3 md:left-3 w-2 h-4 md:w-3 md:h-6 bg-white/40 rounded-full rotate-[-15deg]"></div>
        {/* String */}
        <div className="absolute bottom-[-15px] md:bottom-[-20px] left-1/2 w-0.5 h-4 md:h-6 bg-gray-400 opacity-50"></div>
      </div>
    </motion.div>
  );
};

export default InteractiveBalloons;