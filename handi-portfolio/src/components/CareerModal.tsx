import React, { useState } from 'react';
import { CAREER_TIMELINE, EDUCATION_DATA } from '../data/portfolioData';

interface CareerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CareerModal: React.FC<CareerModalProps> = ({ isOpen, onClose }) => {
  const [careerTab, setCareerTab] = useState<'experience' | 'education'>('experience');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl glass-panel rounded-3xl border border-blue-500/50 shadow-[0_0_60px_rgba(37,99,235,0.4)] p-6 sm:p-10 my-8 max-h-[90vh] overflow-y-auto bg-[#0A1227]"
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

        {/* Header */}
        <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
          <span>✦ PROFESSIONAL PORTFOLIO DOSSIER</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white font-display mb-1">
          CAREER & EDUCATION TRACK
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mb-6 font-sans">
          A comprehensive breakdown of Handi Fauzi Harahap's leadership roles, national energy engineering projects, and formal academic foundation.
        </p>

        {/* Tab Switcher */}
        <div className="flex items-center gap-3 border-b border-blue-500/25 pb-4 mb-6">
          <button 
            onClick={() => setCareerTab('experience')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${careerTab === 'experience' ? 'bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white shadow-[0_0_18px_rgba(37,99,235,0.4)] font-display' : 'bg-[#0B152F] text-slate-300 hover:text-white'}`}>
            Career Timeline (2015 – Present)
          </button>
          <button 
            onClick={() => setCareerTab('education')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${careerTab === 'education' ? 'bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white shadow-[0_0_18px_rgba(37,99,235,0.4)] font-display' : 'bg-[#0B152F] text-slate-300 hover:text-white'}`}>
            Formal Education
          </button>
        </div>

        {/* Tab 1: CAREER TIMELINE */}
        {careerTab === 'experience' && (
          <div className="relative pl-6 sm:pl-8 border-l-2 border-blue-500/35 space-y-8 my-6">
            {CAREER_TIMELINE.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Glowing Royal Blue Marker */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#050914] border-2 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)] group-hover:scale-125 transition-transform"></div>

                <div className="p-5 sm:p-6 rounded-2xl bg-[#070E22] border border-blue-500/25 group-hover:border-blue-400/50 transition-colors shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
                      {item.period}
                    </span>
                    <span className="text-[11px] font-bold text-slate-300 font-display">
                      {item.company}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-black text-white uppercase font-display tracking-wide mb-2 group-hover:text-sky-300 transition-colors">
                    {item.role}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3 font-sans">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-300 font-sans">
                    {item.highlights.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="text-sky-400 shrink-0 font-bold">✦</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: FORMAL EDUCATION */}
        {careerTab === 'education' && (
          <div className="space-y-4 my-6">
            {EDUCATION_DATA.map((edu, idx) => (
              <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-[#070E22] border border-blue-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
                <div>
                  <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest block mb-1">
                    {edu.period}
                  </span>
                  <h4 className="text-base sm:text-lg font-black text-white uppercase font-display">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-bold text-sky-300 block mb-1 font-display">
                    {edu.institution}
                  </span>
                  <p className="text-xs text-slate-300 font-sans">
                    {edu.highlights}
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-[#0B152F] text-slate-200 border border-blue-500/35">
                    Verified Alumnus
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-8 pt-6 border-t border-blue-500/25 flex items-center justify-between">
          <span className="text-xs text-slate-300">
            Handi Fauzi Harahap • Official Curriculum Vitae
          </span>
          <button 
            onClick={onClose}
            className="px-7 py-2.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_18px_rgba(37,99,235,0.4)]">
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
