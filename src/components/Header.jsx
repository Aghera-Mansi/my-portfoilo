import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center text-center border-b border-slate-700/50 pb-10 relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[120px] md:text-[200px] font-black text-slate-800/10 tracking-widest whitespace-nowrap pointer-events-none -z-10 select-none">
        MA
      </div>
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-4xl md:text-6xl font-black tracking-[0.2em] text-white mb-3"
      >
        MANSI AGHERA
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-lg md:text-xl font-medium tracking-[0.3em] text-slate-400 uppercase"
      >
        Frontend Developer
      </motion.h2>
    </motion.div>
  );
};

export default Header;
