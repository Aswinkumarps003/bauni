import React from 'react';
import { motion } from 'framer-motion';
import { Cat } from 'lucide-react';

const BackgroundCats: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
      {/* Walking Cat 1 */}
      <motion.div
        className="absolute bottom-10 left-[-100px] text-pastel-rose"
        animate={{
          x: ['-10vw', '110vw'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          delay: 0
        }}
      >
        <Cat size={64} />
      </motion.div>

       {/* Bouncing Cat 2 */}
       <motion.div
        className="absolute top-1/4 right-[-50px] text-orange-300"
        animate={{
          x: ['110vw', '-10vw'],
          y: [0, -20, 0, -20, 0]
        }}
        transition={{
          x: { duration: 25, repeat: Infinity, ease: "linear" },
          y: { duration: 2, repeat: Infinity }
        }}
      >
        <Cat size={48} className="scale-x-[-1]" />
      </motion.div>

      {/* Floating Head Cat 3 */}
      <motion.div
        className="absolute top-20 left-20 text-gray-400"
        animate={{
          y: [0, 15, 0],
          rotate: [-5, 5, -5]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Cat size={40} />
      </motion.div>

      {/* Chasing Cat 4 */}
      <motion.div
        className="absolute bottom-32 left-[-150px] text-yellow-500"
        animate={{
          x: ['-15vw', '115vw'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
          delay: 5
        }}
      >
        <Cat size={32} />
      </motion.div>
    </div>
  );
};

export default BackgroundCats;