import React from 'react';
import { STATS_DATA } from '../data/portfolioData';

export const StatsBar: React.FC = () => {
  return (
    <section className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-20 sm:mb-28">
      <div className="glass-panel rounded-2xl neon-border p-6 sm:p-8 relative overflow-hidden bg-[#0B152F]/90 shadow-xl shadow-black/50">
        {/* Background accent glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-blue-500/20">
          {STATS_DATA.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col pt-4 sm:pt-0 ${idx !== 0 ? 'sm:pl-6 lg:pl-8' : ''} group`}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-blue-950/70 border border-blue-500/40 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:border-sky-400/80 transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                  {idx === 0 && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  )}
                  {idx === 1 && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  )}
                  {idx === 2 && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                  )}
                  {idx === 3 && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  )}
                </div>
                <span className="text-3xl sm:text-4xl font-black font-display tracking-tight text-white group-hover:text-sky-300 transition-colors drop-shadow-sm">
                  {stat.value}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-black tracking-wider text-white uppercase mt-1 font-display">
                {stat.label}
              </span>
              <span className="text-xs text-slate-300 mt-1 leading-relaxed font-sans">
                {stat.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
