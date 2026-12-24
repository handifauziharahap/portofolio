import React from 'react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';

interface FeaturedWorkProps {
  lang: 'en' | 'id';
  onSelectProject: (project: Project) => void;
  onOpenCareer: () => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  lang,
  onSelectProject,
  onOpenCareer
}) => {
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/')) {
      target.src = './assets/' + target.src.split('/assets/')[1];
    } else if (target.src.includes('assets/')) {
      target.src = './public/assets/' + target.src.split('assets/')[1];
    }
  };

  return (
    <section id="featured-work" className="py-16 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4 border-b border-blue-500/20 pb-6">
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
              <span>✦</span>
              <span>03. CASE STUDIES & VENTURES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white font-display">
              FEATURED WORK
            </h2>
          </div>
          <button 
            onClick={onOpenCareer}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300 hover:text-white transition-colors">
            <span>{lang === 'en' ? 'VIEW ALL PROJECTS →' : 'LIHAT SEMUA PROYEK →'}</span>
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project) => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group relative rounded-2xl glass-panel neon-border neon-border-hover p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1.5 overflow-hidden bg-[#0B152F]/85 shadow-lg shadow-black/40">
              
              {/* Top Tag & ID */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold tracking-widest text-slate-300">
                  PROJECT / {project.number}
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider bg-blue-950/80 border border-blue-500/40 text-sky-300 uppercase shadow-sm">
                  {project.badge}
                </span>
              </div>

              {/* Visual Preview Container - High-Definition Project Graphic */}
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6 bg-[#070D1F] border border-blue-500/30 group-hover:border-sky-400/60 transition-colors shadow-inner">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  onError={handleImgError}
                  className="w-full h-full object-cover object-center opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 filter brightness-100 contrast-105"
                />
                
                {/* Floating Key Metric Badge */}
                <div className="absolute bottom-3 left-3 px-3.5 py-2 rounded-lg bg-[#050914]/90 border border-blue-400/40 text-[11px] font-bold text-slate-100 backdrop-blur-md shadow-md">
                  <span className="text-sky-400 font-extrabold">{project.impactMetrics[0].value}</span> — {project.impactMetrics[0].label}
                </div>
              </div>

              {/* Content Details */}
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white font-display group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-bold text-sky-400 uppercase tracking-wide mt-1 mb-3 font-display">
                  {project.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 leading-relaxed mb-6 font-sans">
                  {lang === 'en' ? project.overview : project.details}
                </p>
              </div>

              {/* Bottom Action Bar */}
              <div className="pt-4 border-t border-blue-500/20 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 3).map((tool, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-[#070E22] text-slate-300 border border-blue-500/30">
                      {tool}
                    </span>
                  ))}
                </div>
                
                {/* Circular Neon Arrow Button */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-sky-400 p-[1.5px] shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:shadow-[0_0_25px_rgba(56,189,248,0.7)] group-hover:scale-110 transition-all flex items-center justify-center">
                  <div className="w-full h-full bg-[#050914] rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-sky-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
