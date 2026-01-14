import React from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section className="py-12 md:py-20 px-4 overflow-hidden z-10 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-3xl md:text-5xl font-display font-bold text-center text-gray-800 mb-10 md:mb-16"
        >
          Baunii Moments 📸
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4 relative px-4 sm:px-0">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, rotate: 0 }}
              whileInView={{ 
                opacity: 1, 
                rotate: img.rotation
              }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white p-2 md:p-3 pb-8 md:pb-12 shadow-lg rounded-sm relative transition-all duration-300 group cursor-pointer border border-gray-100"
              style={{
                zIndex: index % 2 === 0 ? 1 : 2
              }}
            >
              <div className="overflow-hidden aspect-[4/5] bg-gray-100 mb-3 md:mb-4 relative">
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-2xl drop-shadow-md">✨</span>
                </div>
              </div>
              <p className="font-hand text-lg md:text-xl text-center text-gray-700 px-2 truncate">
                {img.caption}
              </p>
            </motion.div>
          ))}
        </div>
        <p className="text-center mt-8 text-gray-400 text-xs md:text-sm italic">Tap on photos to see them shine!</p>
      </div>
    </section>
  );
};

export default Gallery;