import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 w-full max-w-5xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <span className="text-purple-400 font-mono tracking-widest text-sm mb-4 block uppercase">
          05. What's Next?
        </span>
        <h2 className="text-5xl md:text-7xl font-black text-white mb-8">Get In Touch</h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, my inbox is always open!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 w-full">
          <a href="mailto:mansiaghera123@gmai.com" className="glass-card p-8 rounded-3xl flex flex-col items-center gap-6 group glow-pink hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-pink-400 group-hover:border-pink-500/50 transition-colors shadow-lg">
              <Mail size={28} />
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">mansiaghera123@gmai.com</span>
          </a>
          
          <a href="tel:+918767843489" className="glass-card p-8 rounded-3xl flex flex-col items-center gap-6 group glow-green hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-green-400 group-hover:border-green-500/50 transition-colors shadow-lg">
              <Phone size={28} />
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">+91 8767843489</span>
          </a>
          
          <div className="glass-card p-8 rounded-3xl flex flex-col items-center gap-6 group glow-yellow hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-yellow-400 group-hover:border-yellow-500/50 transition-colors shadow-lg">
              <MapPin size={28} />
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">Ahemdabad, Gujarat</span>
          </div>
          
          <a href="https://www.linkedin.com/in/mansi-aghera-bb7a02287" target="_blank" rel="noopener noreferrer" className="glass-card p-8 rounded-3xl flex flex-col items-center gap-6 group glow-cyan hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 transition-colors shadow-lg">
              <LinkedinIcon />
            </div>
            <span className="text-sm font-medium text-slate-300 break-all text-center group-hover:text-white transition-colors">LinkedIn Profile</span>
          </a>
        </div>

        <a 
          href="mailto:mansiaghera123@gmai.com"
          className="relative inline-flex group"
        >
          <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-full blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
          <button className="relative inline-flex items-center justify-center px-12 py-5 text-lg font-bold text-white transition-all duration-200 bg-[#030712] border border-white/10 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
            Say Hello
          </button>
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;
