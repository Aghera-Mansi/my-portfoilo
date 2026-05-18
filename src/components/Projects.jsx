import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Lock, X, Layout, Settings, Trophy, ShieldAlert, Sparkles, Terminal, ShieldCheck } from 'lucide-react';

const allProjects = [
  {
    id: 1,
    name: 'MAXGEN TECHNOLOGIES',
    type: 'Corporate Website',
    status: 'Completed',
    tech: ['Next.js', 'Tailwind CSS', 'JavaScript'],
    description: 'A modern, high-performance corporate platform designed for showcasing digital solutions with optimized web vitals and premium aesthetics.',
    bullets: [
      'Developed responsive company website using Next.js and Tailwind CSS.',
      'Built modern UI sections with optimized layouts and reusable components.',
      'Improved website responsiveness across desktop and mobile devices.',
      'Collaborated on production-ready frontend implementation.'
    ],
    features: [
      'Visual Asset Optimization & Next.js Image caching.',
      'SEO-structured metadata for high search rankings.',
      'Fluid page transitions & scroll-triggered micro-animations.'
    ],
    challenges: 'Ensuring design fidelity across multiple screen resolutions while keeping bundle size extremely light to ensure instantaneous page loads.',
    link: 'https://maxgentechnologies.com/',
    isConfidential: false
  },
  {
    id: 2,
    name: 'Automotive Distributor Panel',
    type: 'Admin Panel / B2B Portal',
    status: 'Ongoing',
    tech: ['React.js', 'Tailwind CSS'],
    description: 'Enterprise-grade administration dashboard under active development. Protected by Non-Disclosure Agreement (NDA).',
    link: null,
    isConfidential: true,
    secretEmoji: '🏎️🔑',
    secretTitle: 'AUTOMOTIVE LOGISTICS PORTAL',
    secretMessage: "Refining the distributor logistics dashboard and dynamic ordering system for a premium automotive films brand. Shhh... it's a classified workspace! 🤫🏎️💨"
  },
  {
    id: 3,
    name: 'Automotive Corporate Platform',
    type: 'Business Website',
    status: 'Ongoing',
    tech: ['React.js', 'Next.js', 'Tailwind CSS'],
    description: 'Consumer brand product showcase platform with custom catalog architecture. Protected by Non-Disclosure Agreement (NDA).',
    link: null,
    isConfidential: true,
    secretEmoji: '🚗💎',
    secretTitle: 'BRAND DISCOVERY PLATFORM',
    secretMessage: "Crafting a high-performance interactive product catalog and film visualizer for a global automotive films enterprise. Under wraps! 🏎️✨"
  },
  {
    id: 4,
    name: 'Entertainment & Media Aggregator',
    type: 'Media Platform UI',
    status: 'Ongoing',
    tech: ['Next.js', 'Tailwind CSS'],
    description: 'High-traffic media distribution and social publishing portal UI. Protected by Non-Disclosure Agreement (NDA).',
    link: null,
    isConfidential: true,
    secretEmoji: '🍿🎬',
    secretTitle: 'CELEBRITY TREND HUB',
    secretMessage: "Building a high-traffic, dynamic trending catalog and interactive feed aggregator for celebrity/media publishing. Behind the scenes work! 🤫🎥🍿"
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptionStage, setDecryptionStage] = useState(0);

  const handleCardClick = (project) => {
    setSelectedProject(project);
    if (project.isConfidential) {
      setIsDecrypting(true);
      setDecryptionStage(0);
    }
  };

  useEffect(() => {
    if (selectedProject?.isConfidential && isDecrypting) {
      const t1 = setTimeout(() => setDecryptionStage(1), 400);
      const t2 = setTimeout(() => setDecryptionStage(2), 800);
      const t3 = setTimeout(() => setDecryptionStage(3), 1200);
      const t4 = setTimeout(() => setIsDecrypting(false), 1800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [selectedProject, isDecrypting]);

  const handleLinkClick = (e, link) => {
    e.stopPropagation();
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="py-32 px-6 w-full max-w-6xl mx-auto relative z-10">
      <div className="flex flex-col items-center mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-mono tracking-widest text-sm mb-4 block uppercase"
        >
          04. My Work
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>
        <p className="text-slate-400 mt-4 max-w-xl">
          Click on any card to decrypt classified project specs or view interactive live details.
        </p>
      </div>

      {/* Grid of Compact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {allProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onClick={() => handleCardClick(project)}
            data-cursor={project.isConfidential ? "nda" : "project"}
            className="glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between relative group transition-all duration-300 cursor-pointer hover:border-primary/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] overflow-hidden"
          >
            {/* Ambient card pulse glow */}
            <div className="absolute -inset-20 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            {/* Top Right Icon / Link */}
            <div className="absolute top-6 right-6 z-20">
              {project.isConfidential ? (
                <div className="px-3 py-1 bg-yellow-500/5 border border-yellow-500/10 rounded-full text-[10px] font-mono text-yellow-500/80 flex items-center gap-1.5" title="NDA Protected">
                  <Lock size={10} /> NDA Locked
                </div>
              ) : (
                project.link && (
                  <button
                    onClick={(e) => handleLinkClick(e, project.link)}
                    data-cursor="live"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-primary hover:bg-white/10 hover:border-primary/40 flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer"
                    title="Visit Live Website"
                  >
                    <ExternalLink size={16} />
                  </button>
                )
              )}
            </div>
            
            <div className="space-y-4 pr-16 relative z-10">
              <span className="text-xs font-mono tracking-widest text-primary uppercase block">
                {project.type}
              </span>
              <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5 relative z-10">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 font-mono text-[10px]">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Portal-rendered Modal to prevent Stacking Context glitches */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              {selectedProject.isConfidential ? (
                /* ----------------- CYBERPUNK CLASSIFIED MODAL FLOW ----------------- */
                isDecrypting ? (
                  /* Decryption Terminal UI Loader */
                  <motion.div 
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    className="glass-card w-full max-w-md rounded-[32px] bg-[#02050e] border border-cyan-500/30 p-8 flex flex-col gap-6 relative shadow-[0_0_50px_rgba(6,182,212,0.15)]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                      <Terminal className="text-primary animate-pulse" size={20} />
                      <span className="text-xs font-mono font-bold tracking-widest text-primary">SECURE DECRYPTION TERMINAL</span>
                    </div>

                    <div className="space-y-3 font-mono text-xs md:text-sm text-slate-300 min-h-[140px] leading-relaxed">
                      {decryptionStage >= 0 && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <span className="text-primary font-bold">&gt;</span> INITIALIZING NDA CONNECTION... [OK]
                        </motion.p>
                      )}
                      {decryptionStage >= 1 && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <span className="text-yellow-500 font-bold">&gt;</span> BYPASSING CONFIDENTIAL BLOCKS [AES-256]...
                        </motion.p>
                      )}
                      {decryptionStage >= 2 && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <span className="text-purple-400 font-bold">&gt;</span> DECRYPTING PROJECT WORKSPACE SPECIFICATIONS...
                        </motion.p>
                      )}
                      {decryptionStage >= 3 && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400 font-bold">
                          <span className="text-green-400">&gt;</span> ACCESS GRANTED. REVEALING DECRYPTED spec.dat!
                        </motion.p>
                      )}
                      
                      {/* Interactive blinking cursor */}
                      <span className="inline-block w-2.5 h-4 bg-primary animate-pulse mt-1"></span>
                    </div>

                    {/* Progress slider bar */}
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.8, ease: "easeInOut" }}
                        className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                      />
                    </div>
                  </motion.div>
                ) : (
                  /* Decrypted Top-Secret Reveal Screen */
                  <motion.div 
                    initial={{ scale: 0.85, rotate: -1, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="glass-card w-full max-w-lg rounded-[36px] bg-[#030712]/95 border border-red-500/30 overflow-hidden shadow-2xl relative p-8 md:p-10 flex flex-col items-center text-center gap-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="absolute top-4 right-4">
                      <button 
                        onClick={() => setSelectedProject(null)}
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Sweeping digital scan line animation */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent h-1/2 w-full animate-pulse pointer-events-none border-t border-b border-red-500/10"></div>

                    {/* Rotating Cyber circles with the Animated Emoji */}
                    <div className="relative w-32 h-32 flex items-center justify-center mt-4">
                      {/* Rotating Target circle */}
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                        className="absolute inset-0 border-2 border-dashed border-red-500/30 rounded-full"
                      />
                      {/* Inner Counter-Rotating circle */}
                      <motion.div 
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                        className="absolute inset-2 border border-dotted border-purple-500/40 rounded-full"
                      />
                      
                      {/* Center Emoji */}
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(239,68,68,0.25)] relative"
                      >
                        {selectedProject.secretEmoji}
                      </motion.div>
                    </div>

                    <div className="space-y-2 relative z-10">
                      <span className="text-xs font-mono font-bold tracking-widest text-red-500 uppercase flex items-center justify-center gap-1.5">
                        <ShieldCheck size={14} className="text-red-500 animate-pulse" /> DECRYPTED SECURE FILE
                      </span>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight">
                        {selectedProject.secretTitle}
                      </h3>
                    </div>

                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl relative overflow-hidden w-full">
                      <div className="absolute top-0 left-0 w-2 h-full bg-red-500/50"></div>
                      <p className="text-slate-300 text-base md:text-lg leading-relaxed pl-2">
                        {selectedProject.secretMessage}
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-3 w-full mt-2 relative z-10">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <Lock size={12} className="text-yellow-500" /> CONFIDENTIAL CLIENT ENGAGEMENT
                      </div>
                      <span className="text-gradient font-bold tracking-wider uppercase text-sm animate-pulse flex items-center gap-1.5">
                        <Sparkles size={14} className="text-purple-400 animate-spin" /> SOMETHING AMAZING IS COMING SOON
                      </span>
                    </div>

                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="w-full py-4 mt-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-2xl text-red-400 hover:text-white font-semibold tracking-wide transition-all cursor-pointer shadow-lg shadow-red-500/5"
                    >
                      Close Database File
                    </button>
                  </motion.div>
                )
              ) : (
                /* ----------------- COMPLETED DETAILS MODAL ----------------- */
                <motion.div 
                  initial={{ scale: 0.9, y: 20, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 20, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="glass-card w-full max-w-3xl rounded-[36px] bg-[#030712] border border-white/10 overflow-hidden shadow-2xl relative flex flex-col max-h-[85vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Top Banner / Title */}
                  <div className="p-8 pb-4 border-b border-white/5 relative flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-mono tracking-widest text-primary uppercase">
                          {selectedProject.type}
                        </span>
                        <span className="px-3 py-0.5 rounded-full text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20">
                          {selectedProject.status}
                        </span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                        {selectedProject.name}
                      </h3>
                    </div>
                    
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Scrollable Details Area */}
                  <div className="p-8 overflow-y-auto space-y-8 flex-1">
                    
                    {/* Description */}
                    <div>
                      <p className="text-slate-300 text-lg leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Core Contributions */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <Layout size={18} className="text-primary" /> Key Contributions
                      </h4>
                      <ul className="grid grid-cols-1 gap-3 pl-1">
                        {selectedProject.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed">
                            <span className="text-primary mt-1 text-xs">◆</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Core Features & Highlights */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <Settings size={18} className="text-secondary" /> Core Features & Architecture
                      </h4>
                      <ul className="grid grid-cols-1 gap-3 pl-1">
                        {selectedProject.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-400 text-sm md:text-base leading-relaxed">
                            <span className="text-secondary mt-1 text-xs">◇</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technical Challenge */}
                    <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Trophy size={14} className="text-yellow-400" /> Key Engineering Challenge
                      </h4>
                      <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                        {selectedProject.challenges}
                      </p>
                    </div>

                    {/* Link & Tech Badges */}
                    <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t) => (
                          <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 font-mono text-xs">
                            {t}
                          </span>
                        ))}
                      </div>

                      <a 
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-primary text-[#030712] font-bold rounded-full hover:bg-primary/95 transition-all flex items-center gap-2 shadow-lg shadow-primary/20 shrink-0"
                      >
                        <ExternalLink size={16} />
                        <span>Visit Live Website</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;
