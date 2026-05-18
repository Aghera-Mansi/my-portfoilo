import React from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, FolderGit2 } from 'lucide-react';

const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
      <Icon size={24} />
    </div>
    <h3 className="text-2xl font-bold tracking-widest text-slate-100 uppercase">{title}</h3>
  </div>
);

const MainContent = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.4 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-12"
    >
      {/* Profile Summary */}
      <motion.div variants={item} className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50 hover:border-secondary/50 transition-colors">
        <SectionHeader title="Profile Summary" icon={User} />
        <p className="text-slate-300 leading-relaxed text-justify">
          Frontend Developer skilled in React.js, Next.js, Tailwind CSS, and JavaScript with hands-on experience building responsive web applications, admin panels, and business websites. Experienced in developing modern UI components, scalable frontend architectures, and user-friendly web interfaces through real-world client projects.
        </p>
      </motion.div>

      {/* Work Experience */}
      <motion.div variants={item}>
        <SectionHeader title="Work Experience" icon={Briefcase} />
        
        <div className="relative border-l-2 border-slate-700 ml-3 pl-8 py-2 space-y-8">
          
          <div className="relative group">
            <div className="absolute w-4 h-4 bg-slate-900 border-2 border-secondary rounded-full -left-[41px] top-1 group-hover:scale-125 group-hover:bg-secondary transition-all"></div>
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
              <div>
                <h4 className="text-xl font-bold text-white group-hover:text-secondary transition-colors">Coding Cloud</h4>
                <p className="text-secondary font-medium mt-1">Frontend Developer</p>
              </div>
              <span className="text-sm text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full mt-2 sm:mt-0 border border-slate-700">
                2026 - PRESENT
              </span>
            </div>
            
            <ul className="mt-4 space-y-2 text-slate-300 list-disc list-outside ml-4 marker:text-slate-500">
              <li className="pl-1 leading-relaxed">Developed responsive web applications and admin panels using React.js and Tailwind CSS</li>
              <li className="pl-1 leading-relaxed">Built reusable UI components for scalable frontend development</li>
              <li className="pl-1 leading-relaxed">Collaborated on real-world client projects and production-ready websites</li>
              <li className="pl-1 leading-relaxed">Improved website responsiveness and user experience across multiple devices</li>
            </ul>
          </div>
          
        </div>
      </motion.div>

      {/* Projects */}
      <motion.div variants={item}>
        <SectionHeader title="Projects" icon={FolderGit2} />
        
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-secondary/50 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/10 group">
            <h4 className="text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">MAXGEN TECHNOLOGIES</h4>
            <p className="text-sm font-medium text-slate-400 mb-4">Next.js | Tailwind CSS</p>
            
            <a href="https://maxgentechnologies.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-secondary hover:text-white mb-5 transition-colors text-sm">
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <GlobeIcon />
              </div>
              https://maxgentechnologies.com/
            </a>
            
            <ul className="space-y-2 text-slate-300 list-disc list-outside ml-4 marker:text-slate-500">
              <li className="pl-1 leading-relaxed">Developed responsive company website using Next.js and Tailwind CSS</li>
              <li className="pl-1 leading-relaxed">Built modern UI sections with optimized layouts and reusable components</li>
              <li className="pl-1 leading-relaxed">Improved website responsiveness across desktop and mobile devices</li>
              <li className="pl-1 leading-relaxed">Collaborated on production-ready frontend implementation</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Mini inline globe icon for project link since we used Globe in sidebar
const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

export default MainContent;
