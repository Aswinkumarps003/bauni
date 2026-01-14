import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ArrowUp, Milk, Ruler, Box } from 'lucide-react';

const HeightCheck: React.FC = () => {
  const [height, setHeight] = useState(157); // cm (approx 5'2)
  const [message, setMessage] = useState("Official Measurement: 5'2\"");
  const [hasStepStool, setHasStepStool] = useState(false);
  const controls = useAnimation();

  const handleGrow = async () => {
    setMessage("Drinking Complan...");
    setHeight(170); // Stretch up
    await controls.start({ scaleY: 1.2, transition: { duration: 0.5 } });
    
    // Snap back
    setMessage("Oops, genetics!");
    setHeight(157);
    await controls.start({ scaleY: 1, transition: { type: "spring", stiffness: 300, damping: 10 } });
    setMessage("Still 5'2\" (and perfect) 💖");
  };

  const handleHeels = () => {
    setMessage("With 6-inch heels...");
    setHeight(165);
    setTimeout(() => {
        setMessage("Balance is hard! Falling back...");
        setHeight(157);
    }, 1800);
  };

  const handleStepStool = () => {
    setHasStepStool(true);
    setMessage("Finally! I can see the top shelf!");
    setHeight(180);
    setTimeout(() => {
        setHasStepStool(false);
        setMessage("Someone took the stool away. 😭");
        setHeight(157);
    }, 3000);
  };

  return (
    <section className="py-12 md:py-20 px-4 bg-white/50 backdrop-blur-sm my-8 md:my-12 mx-2 md:mx-4 rounded-3xl shadow-sm border border-white max-w-4xl lg:mx-auto z-10 relative overflow-hidden">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-2xl md:text-4xl font-display font-bold text-gray-800 flex items-center justify-center gap-2 md:gap-3">
          <Ruler className="text-rose-500 w-6 h-6 md:w-8 md:h-8" />
          The Vertical Reality Check
        </h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">Let's try to defy physics for a second...</p>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-8 md:gap-12 h-auto md:h-80 pb-4 md:pb-8">
        {/* The "Ruler" */}
        <div className="relative h-64 md:h-full w-12 md:w-16 bg-yellow-200 rounded-full border-2 border-yellow-400 flex flex-col justify-between items-center py-4 shadow-inner">
           <span className="text-[10px] md:text-xs font-bold text-gray-500">6'0"</span>
           <span className="text-[10px] md:text-xs font-bold text-gray-500">--</span>
           <span className="text-[10px] md:text-xs font-bold text-gray-500">5'8"</span>
           <span className="text-[10px] md:text-xs font-bold text-gray-500">--</span>
           <span className="text-[10px] md:text-xs font-bold text-gray-500">5'5"</span>
           <div className="absolute top-[60%] w-16 md:w-24 h-0.5 bg-red-500/50 right-0 flex items-center">
             <span className="ml-2 text-red-500 font-bold whitespace-nowrap bg-white/80 px-1 rounded text-[10px] md:text-xs">Goal: 5'3"</span>
           </div>
           <span className="text-[10px] md:text-xs font-bold text-gray-500">5'0"</span>
        </div>

        {/* Baunii Avatar */}
        <div className="relative flex flex-col items-center mt-12 md:mt-0">
            <motion.div 
                animate={controls}
                className="relative"
            >
                {/* Character Body */}
                <div className="w-24 md:w-32 bg-rose-300 rounded-t-full rounded-b-lg relative shadow-lg flex items-center justify-center origin-bottom transition-all duration-500"
                     style={{ height: `${height * 0.8}px` }}>
                    
                    {/* Eyes */}
                    <div className="absolute top-6 md:top-8 flex gap-3 md:gap-4">
                        <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-800 rounded-full"></div>
                        <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gray-800 rounded-full"></div>
                    </div>
                    
                    {/* Blush */}
                    <div className="absolute top-10 md:top-12 w-3 md:w-4 h-1.5 md:h-2 bg-red-400 rounded-full opacity-50"></div>
                    
                    {/* Cat Ears */}
                    <div className="absolute -top-3 md:-top-4 left-3 md:left-4 w-0 h-0 border-l-[8px] md:border-l-[10px] border-l-transparent border-b-[15px] md:border-b-[20px] border-b-rose-400 border-r-[8px] md:border-r-[10px] border-r-transparent"></div>
                    <div className="absolute -top-3 md:-top-4 right-3 md:right-4 w-0 h-0 border-l-[8px] md:border-l-[10px] border-l-transparent border-b-[15px] md:border-b-[20px] border-b-rose-400 border-r-[8px] md:border-r-[10px] border-r-transparent"></div>

                     {/* Text Bubble */}
                    <motion.div 
                        key={message}
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="absolute -top-16 md:-top-24 bg-white p-2 md:p-3 rounded-xl shadow-md border border-gray-100 whitespace-nowrap z-20"
                    >
                        <p className="font-hand text-xs md:text-base text-gray-700">{message}</p>
                        <div className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] md:border-l-[8px] border-l-transparent border-t-[6px] md:border-t-[8px] border-t-white border-r-[6px] md:border-r-[8px] border-r-transparent"></div>
                    </motion.div>
                </div>

                {/* Step Stool */}
                {hasStepStool && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -bottom-4 w-full h-8 bg-amber-600 rounded-md border-b-4 border-amber-800 z-0"
                  />
                )}
            </motion.div>
            <div className="mt-6 md:mt-4 font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm text-sm md:text-base">
                Baunii (Concentrated Awesome)
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8 px-4">
        <button 
            onClick={handleGrow}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-blue-100 text-blue-600 rounded-full font-bold hover:bg-blue-200 transition-colors shadow-sm text-sm md:text-base"
        >
            <Milk size={18} />
            Drink Complan
        </button>
        <button 
            onClick={handleHeels}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-pink-100 text-pink-600 rounded-full font-bold hover:bg-pink-200 transition-colors shadow-sm text-sm md:text-base"
        >
            <ArrowUp size={18} />
            Wear Heels
        </button>
        <button 
            onClick={handleStepStool}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-amber-100 text-amber-700 rounded-full font-bold hover:bg-amber-200 transition-colors shadow-sm text-sm md:text-base"
        >
            <Box size={18} />
            Get a Stool
        </button>
      </div>
    </section>
  );
};

export default HeightCheck;