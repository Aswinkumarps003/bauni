import React from 'react';
import { motion } from 'framer-motion';
import { APP_CONTENT } from '../constants';
import { Gamepad2, Heart, BookOpen, Star, Ruler } from 'lucide-react';

const iconMap = {
  game: Gamepad2,
  heart: Heart,
  book: BookOpen,
  star: Star,
  ruler: Ruler,
};

const Reasons: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-12 max-w-7xl mx-auto z-10 relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
          Why You're <span className="text-rose-500">Legendary</span>
        </h2>
        <p className="text-xl text-gray-600 font-hand">Verified Best Girl (and Support) ✅</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {APP_CONTENT.reasons.map((reason, index) => {
          // @ts-ignore - Dynamic key access
          const Icon = iconMap[reason.icon] || Star;
          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`${reason.color} p-6 rounded-3xl shadow-sm hover:shadow-md transition-all border-2 border-white/50 cursor-default`}
            >
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm text-gray-700">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 font-display">{reason.title}</h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                {reason.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Reasons;