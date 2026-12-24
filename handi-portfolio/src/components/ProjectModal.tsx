import React from 'react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  lang: 'en' | 'id';
  onClose: () => void;
  whatsappUrl: string;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  whatsappUrl
}) => {
  if (!project) return null;

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/')) {
      target.src = './assets/' + target.src.split('/assets/')[1];
    } else if (target.src.includes('assets/')) {
      target.src = './public/assets/' + target.src.split('assets/')[1];
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl glass-panel rounded-3xl border border-blue-500/50 shadow-[0_0_50px_rgba(37,99,235,0.4)] p-6 sm:p-10 my-8 overflow-hidden max-h-[90vh] overflow-y-auto bg-[#0A1227]"
        onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-blue-950/80 border border-blue-500/40 hover:border-sky-400 text-white flex items-center justify-center transition-all hover:scale-110 z-20"
          aria-label="Close modal">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header Info */}
        <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
          <span>✦ CASE STUDY #{project.number}</span>
          <span>•</span>
          <span>{project.period}</span>
        </div>

        <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-display mb-2">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm font-bold text-sky-400 uppercase tracking-wide mb-6 font-display">
          {project.subtitle}
        </p>

        {/* Project Visual Banner */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-blue-500/30 shadow-lg bg-[#070D1F]">
          <img 
            src={project.image} 
            alt={project.title} 
            onError={handleImgError}
            className="w-full h-full object-cover object-center filter brightness-100 contrast-105"
          />
        </div>

        {/* Role pill badge */}
        <div className="p-4 rounded-xl bg-[#060D1E] border border-blue-500/30 text-xs text-slate-100 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-slate-300 font-mono font-semibold">Role:</span>
          <span className="font-extrabold text-sky-300">{project.role}</span>
        </div>

        {/* Impact Metrics 3-Box Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
          {project.impactMetrics.map((metric, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0F1E3D] border border-blue-500/40 text-center shadow-md">
              <span className="font-display text-2xl font-black text-white block mb-1">
                {metric.value}
              </span>
              <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wider font-display">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Full Description & Overview */}
        <div className="space-y-6 text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
          <div>
            <h4 className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase mb-2">
              EXECUTIVE OVERVIEW:
            </h4>
            <p className="p-4 rounded-xl bg-[#060D1E] border border-blue-500/25 text-slate-200 leading-relaxed">
              {lang === 'en' ? project.overview : project.details}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#060D1E] border border-red-500/30">
              <h5 className="text-[11px] font-mono font-bold text-red-400 uppercase mb-3 flex items-center gap-1.5">
                <span>⚠</span> TANTANGAN UTAMA
              </h5>
              <ul className="space-y-2 text-xs text-slate-200">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-400 shrink-0 font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#060D1E] border border-emerald-500/30">
              <h5 className="text-[11px] font-mono font-bold text-emerald-400 uppercase mb-3 flex items-center gap-1.5">
                <span>✓</span> SOLUSI & STRATEGI
              </h5>
              <ul className="space-y-2 text-xs text-slate-200">
                {project.solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 shrink-0 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technology Stack / Tools */}
          <div>
            <h4 className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase mb-3">
              TOOLS & ECOSYSTEM USED:
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-950/80 border border-blue-500/40 text-slate-100">
                  ✦ {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="mt-8 pt-6 border-t border-blue-500/25 flex items-center justify-between">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#0F1E3D] hover:bg-[#162C5B] text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors border border-blue-500/20">
            Close Details
          </button>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:scale-105 transition-all">
            <span>Discuss Similar Project</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>
    </div>
  );
};
