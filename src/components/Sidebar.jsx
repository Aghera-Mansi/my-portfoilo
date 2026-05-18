import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Globe, GraduationCap, Code, Languages, Terminal } from 'lucide-react';

const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 bg-primary/20 rounded-lg text-primary">
      <Icon size={20} />
    </div>
    <h3 className="text-xl font-bold tracking-widest text-slate-100 uppercase">{title}</h3>
  </div>
);

const Sidebar = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-12"
    >
      {/* Contact Section */}
      <motion.div variants={item}>
        <SectionHeader title="Contact" icon={Globe} />
        <ul className="space-y-4 text-slate-300">
          <li className="flex items-start gap-3 group">
            <Phone size={18} className="text-slate-500 mt-1 group-hover:text-primary transition-colors" />
            <span className="group-hover:text-white transition-colors">+91 8767843489</span>
          </li>
          <li className="flex items-start gap-3 group">
            <Mail size={18} className="text-slate-500 mt-1 group-hover:text-primary transition-colors" />
            <a href="mailto:mansiaghera123@gmai.com" className="group-hover:text-white transition-colors hover:underline">
              mansiaghera123@gmai.com
            </a>
          </li>
          <li className="flex items-start gap-3 group">
            <MapPin size={18} className="text-slate-500 mt-1 group-hover:text-primary transition-colors" />
            <span className="group-hover:text-white transition-colors">Ahemdabad, Gujarat</span>
          </li>
          <li className="flex items-start gap-3 group break-all">
            <Globe size={18} className="text-slate-500 mt-1 shrink-0 group-hover:text-primary transition-colors" />
            <a href="https://www.linkedin.com/in/mansi-aghera-bb7a02287" target="_blank" rel="noopener noreferrer" className="group-hover:text-white transition-colors hover:underline">
              linkedin.com/in/mansi-aghera-bb7a02287
            </a>
          </li>
        </ul>
      </motion.div>

      {/* Education Section */}
      <motion.div variants={item}>
        <SectionHeader title="Education" icon={GraduationCap} />
        <div className="space-y-6">
          <div className="relative pl-5 border-l-2 border-slate-700 hover:border-primary transition-colors">
            <div className="absolute w-3 h-3 bg-slate-800 border-2 border-primary rounded-full -left-[7px] top-1.5"></div>
            <p className="text-sm text-primary font-semibold mb-1">2022 - 2026</p>
            <h4 className="text-white font-bold tracking-wider">GANPAT UNIVERSITY</h4>
            <ul className="mt-2 space-y-1 text-slate-400 text-sm list-disc list-inside">
              <li>B.tech Computer Engineering</li>
              <li>CGPA: 7.91</li>
            </ul>
          </div>
          
          <div className="relative pl-5 border-l-2 border-slate-700 hover:border-primary transition-colors">
            <div className="absolute w-3 h-3 bg-slate-800 border-2 border-primary rounded-full -left-[7px] top-1.5"></div>
            <p className="text-sm text-primary font-semibold mb-1">2020 - 2022</p>
            <h4 className="text-white font-bold tracking-wider leading-tight">ST. LAWRENCE HIGH SCHOOL &<br/>JUNIOR COLLEGE</h4>
            <ul className="mt-2 space-y-1 text-slate-400 text-sm list-disc list-inside">
              <li>HSC : 75%</li>
              <li>SSC: 89%</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Skills Section */}
      <motion.div variants={item}>
        <SectionHeader title="Skills" icon={Code} />
        <div className="space-y-4">
          <div>
            <h5 className="text-white text-sm font-semibold mb-2">Frontend</h5>
            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 hover:border-primary hover:text-white transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h5 className="text-white text-sm font-semibold mb-2">Backend</h5>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 hover:border-primary hover:text-white transition-all cursor-default">
                Basic Node.js
              </span>
            </div>
          </div>
          <div>
            <h5 className="text-white text-sm font-semibold mb-2">Database</h5>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 hover:border-primary hover:text-white transition-all cursor-default">
                MySQL
              </span>
            </div>
          </div>
          <div>
            <h5 className="text-white text-sm font-semibold mb-2">Tools</h5>
            <div className="flex flex-wrap gap-2">
              {['Git', 'GitHub', 'VS Code', 'Vercel'].map(tool => (
                <span key={tool} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 hover:border-primary hover:text-white transition-all cursor-default">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Languages Section */}
      <motion.div variants={item}>
        <SectionHeader title="Languages" icon={Languages} />
        <div className="flex flex-wrap gap-3">
          {['English', 'Hindi', 'Gujarati', 'Marathi'].map(lang => (
            <div key={lang} className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-sm text-slate-300">{lang}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;
