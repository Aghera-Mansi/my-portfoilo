import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import CosmicCanvas from './components/CosmicCanvas';

function App() {
  return (
    <div className="bg-[#030712] text-slate-200 min-h-screen font-sans selection:bg-primary/30 relative">
      {/* Animated Deep Space Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[150px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full bg-purple-500/10 blur-[150px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] rounded-full bg-cyan-500/10 blur-[150px] mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
        
        {/* Interactive cosmic space particles and mouse trails */}
        <CosmicCanvas />

        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      </div>

      {/* Premium responsive custom cursor */}
      <CustomCursor />

      <Navbar />
      
      <main className="relative z-10 flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 relative z-10 bg-[#030712]/50 backdrop-blur-md">
        <p>© {new Date().getFullYear()} Mansi Aghera. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
}

export default App;
