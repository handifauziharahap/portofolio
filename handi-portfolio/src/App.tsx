import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { FeaturedWork } from './components/FeaturedWork';
import { ProjectModal } from './components/ProjectModal';
import { SkillsAndAbout } from './components/SkillsAndAbout';
import { CareerModal } from './components/CareerModal';
import { WorkProcess } from './components/WorkProcess';
import { Testimonial } from './components/Testimonial';
import { Footer } from './components/Footer';
import { Project, CONTACT_DATA } from './data/portfolioData';

export const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'id'>('en');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCareerModalOpen, setIsCareerModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Auto-clear toast
  useEffect(() => {
    if (toastMsg) {
      const t = setTimeout(() => setToastMsg(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toastMsg]);

  // Handle ESC key to dismiss modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setIsCareerModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setToastMsg(`Copied ${label} to clipboard!`);
    if ((window as any).confetti) {
      (window as any).confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#2563EB', '#38BDF8', '#E2E8F0']
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative bg-[#050914] text-slate-200">
      
      {/* Background ambient lighting with Royal Blue & Ice Cyan */}
      <div className="fixed inset-0 pointer-events-none cyber-grid z-0 opacity-80"></div>
      <div className="fixed top-[-10%] left-[20%] w-[650px] h-[650px] bg-blue-700/15 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] right-[-10%] w-[550px] h-[550px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[650px] h-[650px] bg-blue-900/20 rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-blue-950/90 text-white border border-sky-400/50 shadow-[0_0_30px_rgba(56,189,248,0.4)] backdrop-blur-md animate-bounce">
          <svg className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-bold tracking-wide font-display">{toastMsg}</span>
        </div>
      )}

      {/* Main Page Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar lang={lang} setLang={setLang} />
        
        <main className="flex-1">
          <Hero lang={lang} onOpenCareer={() => setIsCareerModalOpen(true)} />
          <StatsBar />
          <FeaturedWork 
            lang={lang} 
            onSelectProject={(p) => setSelectedProject(p)} 
            onOpenCareer={() => setIsCareerModalOpen(true)} 
          />
          <SkillsAndAbout 
            lang={lang} 
            onOpenCareer={() => setIsCareerModalOpen(true)} 
          />
          <WorkProcess lang={lang} />
          <Testimonial lang={lang} />
        </main>

        <Footer onCopy={handleCopy} />
      </div>

      {/* Modals */}
      <ProjectModal 
        project={selectedProject} 
        lang={lang} 
        onClose={() => setSelectedProject(null)} 
        whatsappUrl={CONTACT_DATA.whatsappUrl} 
      />

      <CareerModal 
        isOpen={isCareerModalOpen} 
        onClose={() => setIsCareerModalOpen(false)} 
      />

    </div>
  );
};

export default App;
