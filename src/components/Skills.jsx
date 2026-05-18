import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiNodedotjs, SiMysql, SiGithub, SiVercel, SiHtml5 } from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';

const skillsData = [
  { name: 'React.js', colorClass: 'glow-cyan', iconColor: 'text-[#61DAFB]', icon: SiReact },
  { name: 'Next.js', colorClass: 'glow-purple', iconColor: 'text-white', icon: SiNextdotjs },
  { name: 'Tailwind CSS', colorClass: 'glow-cyan', iconColor: 'text-[#06B6D4]', icon: SiTailwindcss },
  { name: 'JavaScript', colorClass: 'glow-yellow', iconColor: 'text-[#F7DF1E]', icon: SiJavascript },
  { name: 'HTML5', colorClass: 'glow-pink', iconColor: 'text-[#E34F26]', icon: SiHtml5 },
  { name: 'CSS3', colorClass: 'glow-cyan', iconColor: 'text-[#1572B6]', icon: FaCss3Alt },
  { name: 'Node.js', colorClass: 'glow-green', iconColor: 'text-[#339933]', icon: SiNodedotjs },
  { name: 'MySQL', colorClass: 'glow-purple', iconColor: 'text-[#4479A1]', icon: SiMysql },
  { name: 'Git & GitHub', colorClass: 'glow-pink', iconColor: 'text-white', icon: SiGithub },
  { name: 'Vercel', colorClass: 'glow-purple', iconColor: 'text-white', icon: SiVercel },
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 w-full max-w-6xl mx-auto relative z-10">
      <div className="flex flex-col items-center mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-secondary font-mono tracking-widest text-sm mb-4 block uppercase"
        >
          02. Technical Arsenal
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white"
        >
          My <span className="text-gradient">Skills</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {skillsData.map((skill, index) => {
          const IconComponent = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 cursor-crosshair ${skill.colorClass} group`}
            >
              <div className={`w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_currentColor] ${skill.iconColor}`}>
                <IconComponent size={32} className={skill.iconColor} />
              </div>
              <span className="font-semibold text-slate-300 group-hover:text-white transition-colors">{skill.name}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Languages Snippet */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 flex flex-col items-center"
      >
        <h3 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-widest text-center">Languages Spoken</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['English', 'Hindi', 'Gujarati', 'Marathi'].map((lang) => (
            <div key={lang} className="px-6 py-3 glass-card rounded-full text-slate-200 text-sm font-medium border border-white/10 hover:border-primary/50 transition-colors">
              {lang}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
