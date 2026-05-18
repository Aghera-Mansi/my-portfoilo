import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 w-full max-w-4xl mx-auto relative z-10">
      <div className="flex flex-col items-center mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-pink-400 font-mono tracking-widest text-sm mb-4 block uppercase"
        >
          03. My Journey
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          Work <span className="text-gradient">Experience</span>
        </motion.h2>
      </div>

      <div className="relative">
        {/* Glowing vertical line */}
        <div className="absolute left-[27px] md:left-[39px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-transparent"></div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative pl-20 md:pl-28 group"
        >
          {/* Glowing node */}
          <div className="absolute left-0 top-6 w-14 h-14 md:w-20 md:h-20 bg-[#030712] border-2 border-purple-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)] z-10 group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300">
            <Briefcase className="text-purple-400 group-hover:text-primary transition-colors" size={24} />
          </div>

          <div className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden glow-purple">
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4 relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Frontend Developer</h3>
                <h4 className="text-xl text-purple-400 font-medium">Coding Cloud</h4>
              </div>
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/30 rounded-full text-sm font-bold tracking-widest uppercase">
                2026 - PRESENT
              </div>
            </div>
            
            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start gap-4">
                <span className="text-purple-400 mt-1.5 text-xs">◆</span>
                <span className="leading-relaxed text-lg">Developed responsive web applications and admin panels using <span className="text-white font-medium">React.js</span> and <span className="text-white font-medium">Tailwind CSS</span></span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-purple-400 mt-1.5 text-xs">◆</span>
                <span className="leading-relaxed text-lg">Built reusable UI components for scalable frontend development</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-purple-400 mt-1.5 text-xs">◆</span>
                <span className="leading-relaxed text-lg">Collaborated on real-world client projects and production-ready websites</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-purple-400 mt-1.5 text-xs">◆</span>
                <span className="leading-relaxed text-lg">Improved website responsiveness and user experience across multiple devices</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
