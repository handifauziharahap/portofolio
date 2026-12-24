import React from 'react';
import { HERO_DATA } from '../data/portfolioData';

interface HeroProps {
  lang: 'en' | 'id';
  onOpenCareer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenCareer }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/')) {
      target.src = './assets/' + target.src.split('/assets/')[1];
    } else if (target.src.includes('assets/')) {
      target.src = './public/assets/' + target.src.split('assets/')[1];
    }
  };

  return (
    <section className="relative pt-8 pb-20 sm:pt-14 sm:pb-32 overflow-hidden">
      
      {/* Massive Background Typography: HANDI HARAHAP with Ice-Blue Stroke */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <span className="font-display text-[14vw] sm:text-[15vw] font-black uppercase tracking-normal stroke-text opacity-50 leading-none whitespace-nowrap transform -translate-y-8 drop-shadow-[0_0_30px_rgba(59,130,246,0.15)]">
          {HERO_DATA.bgName}
        </span>
      </div>

      {/* Ambient Royal Blue & Ice Radial Backlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-700/25 via-blue-500/20 to-sky-400/15 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Hero Left Column (Copy, Title, CTA) */}
          <div className="lg:col-span-4 flex flex-col items-start order-2 lg:order-1 pt-6 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-950/70 border border-blue-500/40 text-sky-300 text-xs font-mono font-bold tracking-wider mb-4 shadow-sm">
              <span>✦</span>
              <span>{lang === 'en' ? 'BUSINESS & DIGITAL LEADER' : 'PEMIMPIN OPERASIONAL & DIGITAL'}</span>
            </div>

            <p className="text-xs sm:text-sm font-bold tracking-widest text-slate-300 uppercase mb-2 font-display">
              {HERO_DATA.headlinePre}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight mb-5 font-display drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              BUSINESS & DIGITAL <br />
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-white bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(56,189,248,0.5)]">
                SPECIALIST
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-sans">
              {HERO_DATA.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#featured-work" 
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:shadow-[0_0_35px_rgba(56,189,248,0.8)] transition-all duration-300 transform hover:-translate-y-0.5">
                <span>{lang === 'en' ? 'VIEW MY WORK' : 'LIHAT PORTOFOLIO'}</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </a>

              <button 
                onClick={onOpenCareer}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#0B152F]/90 hover:bg-[#12224A] text-slate-100 hover:text-white text-xs font-bold uppercase tracking-wider border border-blue-500/30 transition-all shadow-md">
                <span>{lang === 'en' ? 'CAREER TIMELINE' : 'REKAM JEJAK'}</span>
                <svg className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </button>
            </div>
          </div>

          {/* Hero Center Column: Portrait Clear, Stable, High-Res */}
          <div className="lg:col-span-5 relative flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[450px]">
              
              {/* Glowing circular neon ring backdrop */}
              <div className="absolute inset-0 rounded-full border border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.35)] animate-pulse-slow pointer-events-none scale-95"></div>

              {/* High-definition portrait without aggressive mask */}
              <div className="relative overflow-visible pt-2 flex justify-center">
                <img 
                  src="./assets/hero-portrait.png" 
                  alt="Handi Fauzi Harahap" 
                  onError={handleImageError}
                  className="w-full h-auto max-h-[560px] object-contain portrait-clean transition-transform duration-500 hover:scale-[1.02]"
                />
                {/* Subtle soft bottom blend to seamlessly meet card boundary */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#050914] via-[#050914]/60 to-transparent pointer-events-none"></div>
              </div>

              {/* Floating Monogram Pill on bottom corner */}
              <div className="absolute bottom-4 left-3 glass-panel border border-blue-400/40 px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse"></div>
                <div className="text-xs font-bold text-slate-100 font-display">
                  <span className="text-sky-300 font-black">10+ Years</span> Leadership
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Column: Floating Handwritten Tagline & Vertical Service Stack */}
          <div className="lg:col-span-3 flex flex-col justify-center order-3 mt-4 lg:mt-0">
            
            {/* Floating Script Tagline in Ice-Cyan */}
            <div className="mb-8 transform -rotate-3 hover:rotate-0 transition-transform cursor-default">
              <span className="font-script text-3xl sm:text-4xl text-sky-300 drop-shadow-[0_0_15px_rgba(56,189,248,0.6)] block font-bold">
                "{HERO_DATA.handwrittenTagline}"
              </span>
              <div className="w-36 h-1 bg-gradient-to-r from-sky-400 to-transparent rounded-full mt-1.5"></div>
            </div>

            {/* Vertical Service Stack */}
            <div className="flex flex-col gap-3.5">
              <span className="text-[11px] font-mono font-bold tracking-widest text-slate-300 uppercase mb-1">
                CORE SERVICES:
              </span>
              {HERO_DATA.services.map((srv) => (
                <div 
                  key={srv.id} 
                  className="group p-4 rounded-xl glass-panel neon-border neon-border-hover transition-all duration-300 bg-[#0B152F]/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-bold text-sky-400">
                      [ {srv.id} ]
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500/50 group-hover:bg-sky-400 transition-colors"></span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold tracking-wide text-white uppercase font-display group-hover:text-sky-200 transition-colors">
                    {srv.name}
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-1 leading-snug font-sans">
                    {srv.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
