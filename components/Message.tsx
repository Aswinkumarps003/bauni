import React from 'react';
import { motion } from 'framer-motion';
import { APP_CONTENT } from '../constants';
import { Quote } from 'lucide-react';

const Message: React.FC = () => {
  return (
    <section className="py-12 md:py-24 px-4 z-10 relative flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white max-w-2xl w-full p-6 md:p-12 rounded-3xl shadow-xl relative border border-gray-100"
      >
        <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 text-rose-300 transform -rotate-12">
          <Quote size={40} className="md:w-12 md:h-12" fill="currentColor" />
        </div>
        
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-300 via-purple-300 to-blue-300 rounded-t-3xl" />

        <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-800 mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
          {APP_CONTENT.message.title} 💌
        </h3>

        <div className="text-sm md:text-lg text-gray-600 font-sans leading-relaxed whitespace-pre-line">
          {APP_CONTENT.message.body}
        </div>

        <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100 flex justify-end">
          <p className="font-hand text-xl md:text-2xl text-rose-500 rotate-2">
            {APP_CONTENT.message.signature}
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Message;