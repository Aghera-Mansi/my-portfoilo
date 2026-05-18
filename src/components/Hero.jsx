import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Typewriter = ({ words, typingSpeed = 100, deletingSpeed = 50, delayBetween = 2000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeWord) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delayBetween);
    }

    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delayBetween]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse text-primary font-medium">|</span>
    </span>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 w-full max-w-6xl mx-auto relative">
      <div className="flex flex-col items-center text-center relative w-full z-10">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur opacity-30"></div>
          <div className="relative px-6 py-2 bg-black/50 backdrop-blur-xl border border-white/10 rounded-full">
            <span className="text-sm font-medium tracking-widest text-slate-300 uppercase">
              Welcome to my universe
            </span>
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[100px] font-black tracking-tighter text-white mb-4 leading-none"
        >
          MANSI <span className="text-gradient">AGHERA</span>
        </motion.h1>
        
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-2xl md:text-4xl font-light text-slate-400 mb-12 h-[48px] flex items-center justify-center"
        >
          I am a&nbsp;<span className="text-white font-medium"><Typewriter words={['Frontend Developer.', 'React Specialist.', 'Creative Developer.']} /></span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex gap-6"
        >
          <a href="#projects" className="relative group overflow-hidden rounded-full p-[1px]">
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
            <div className="relative bg-[#030712] px-8 py-4 rounded-full transition-all duration-300 group-hover:bg-transparent">
              <span className="text-white font-semibold tracking-wide">View Projects</span>
            </div>
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <a href="#about" className="text-slate-500 hover:text-white transition-colors">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
