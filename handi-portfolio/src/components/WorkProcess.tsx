import React from 'react';
import { WORK_PROCESS_STEPS } from '../data/portfolioData';

interface WorkProcessProps {
  lang: 'en' | 'id';
}

export const WorkProcess: React.FC<WorkProcessProps> = ({ lang }) => {
  return (
    <section id="process" className="py-16 sm:py-24 relative z-10 bg-[#070D1F]/60 border-y border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <span>✦</span>
            <span>06. METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white font-display">
            MY WORK PROCESS
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 font-sans">
            {lang === 'en'
              ? 'A systematic 5-step framework transforming business chaos into scalable, automated systems.'
              : 'Kerangka kerja 5 langkah sistematis mengubah hambatan operasional menjadi sistem otomasi terukur.'}
          </p>
        </div>

        {/* 5 Connected Step Cards */}
        <div className="relative">
          {/* Horizontal glowing connector line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-700 via-sky-400 to-blue-700 -translate-y-12 z-0 opacity-45"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
            {WORK_PROCESS_STEPS.map((step, idx) => (
              <div 
                key={step.step}
                className="glass-panel rounded-2xl p-5 border border-blue-500/30 hover:border-sky-400/70 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 shadow-[0_0_20px_rgba(0,0,0,0.6)] bg-[#0B152F]/90">
                
                <div>
                  {/* Step Number & Icon Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      style={{ color: step.color }}
                      className="font-display text-2xl font-black tracking-tight">
                      {step.step}
                    </span>
                    <div 
                      style={{ backgroundColor: step.color + '25', borderColor: step.color + '60' }}
                      className="w-10 h-10 rounded-xl border flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-sm">
                      <span className="font-mono text-xs font-bold text-sky-300">0{idx + 1}</span>
                    </div>
                  </div>

                  {/* Step Title */}
                  <h4 className="text-sm font-black text-white uppercase tracking-wider font-display mb-1 group-hover:text-sky-300 transition-colors">
                    {step.step}
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-sky-400 block mb-2">
                    {step.title}
                  </span>

                  {/* Description */}
                  <p className="text-xs text-slate-200 leading-relaxed font-sans">
                    {lang === 'en' ? step.description : step.indonesian}
                  </p>
                </div>

                {/* Bottom indicator */}
                <div className="mt-5 pt-3 border-t border-blue-500/20 flex items-center justify-between">
                  <span className="text-[10px] text-slate-300 font-mono">Stage {idx + 1}/5</span>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: step.color }}></div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
