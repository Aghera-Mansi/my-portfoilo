import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 w-full max-w-6xl mx-auto relative z-10">
      <div className="flex flex-col items-center mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-mono tracking-widest text-sm mb-4 block uppercase"
        >
          01. Discover
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Summary */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <User size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white">Profile Summary</h3>
          </div>
          
          <p className="text-slate-300 leading-relaxed text-lg mb-6 relative z-10">
            Frontend Developer skilled in <span className="text-cyan-400 font-medium">React.js</span>, <span className="text-white font-medium">Next.js</span>, <span className="text-cyan-300 font-medium">Tailwind CSS</span>, and JavaScript with hands-on experience building responsive web applications, admin panels, and business websites.
          </p>
          <p className="text-slate-300 leading-relaxed text-lg relative z-10">
            Experienced in developing modern UI components, scalable frontend architectures, and user-friendly web interfaces through real-world client projects. I am passionate about creating seamless digital experiences.
          </p>

          <div className="mt-8 flex items-center gap-4 text-sm font-mono text-slate-400">
            <Zap className="text-yellow-400" size={16} /> Fast Learner
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
            Problem Solver
          </div>
        </motion.div>

        {/* Education */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors duration-500"></div>
          
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
              <GraduationCap size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white">Education</h3>
          </div>
          
          <div className="space-y-10 relative z-10">
            <div className="relative pl-8 border-l border-slate-700/50">
              <div className="absolute w-4 h-4 bg-[#030712] border-2 border-secondary rounded-full -left-[8.5px] top-1 shadow-[0_0_10px_rgba(139,92,246,0.6)]"></div>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full mb-3 tracking-wider">2022 - 2026</span>
              <h4 className="text-xl text-white font-bold mb-1">GANPAT UNIVERSITY</h4>
              <p className="text-slate-400 font-medium">B.tech Computer Engineering</p>
              <p className="text-slate-500 text-sm mt-2">CGPA: <span className="text-white font-medium">7.91</span></p>
            </div>
            
            <div className="relative pl-8 border-l border-slate-700/50">
              <div className="absolute w-4 h-4 bg-[#030712] border-2 border-slate-600 rounded-full -left-[8.5px] top-1"></div>
              <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 text-xs font-bold rounded-full mb-3 tracking-wider">2020 - 2022</span>
              <h4 className="text-lg text-white font-bold mb-1 leading-tight">ST. LAWRENCE HIGH SCHOOL & JUNIOR COLLEGE</h4>
              <div className="flex gap-4 mt-2">
                <p className="text-slate-500 text-sm">HSC: <span className="text-white font-medium">75%</span></p>
                <p className="text-slate-500 text-sm">SSC: <span className="text-white font-medium">89%</span></p>
              </div>
              
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
