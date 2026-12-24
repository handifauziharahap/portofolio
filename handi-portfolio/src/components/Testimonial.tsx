import React from 'react';
import { TESTIMONIAL_DATA } from '../data/portfolioData';

interface TestimonialProps {
  lang: 'en' | 'id';
}

export const Testimonial: React.FC<TestimonialProps> = ({ lang }) => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl glass-panel neon-border p-8 sm:p-12 overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.25)] bg-[#0B152F]/90">
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

          {/* Big Stylized Quote Mark in Sky Blue */}
          <div className="text-6xl sm:text-7xl font-serif text-sky-400/40 select-none leading-none mb-2">
            “
          </div>

          {/* Quote Text in Crisp High-Contrast White */}
          <blockquote className="text-base sm:text-xl lg:text-2xl font-medium text-slate-100 leading-relaxed font-sans mb-8 relative z-10">
            {TESTIMONIAL_DATA.quote}
          </blockquote>

          {/* Author Info & Rating */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-blue-500/20 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-700 via-blue-500 to-sky-400 p-[2px] shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                <div className="w-full h-full rounded-full bg-[#050914] flex items-center justify-center font-display font-black text-lg text-sky-300">
                  RP
                </div>
              </div>
              <div>
                <h4 className="text-base font-black text-white uppercase font-display tracking-wide">
                  {TESTIMONIAL_DATA.author}
                </h4>
                <p className="text-xs text-slate-300 font-sans">
                  {TESTIMONIAL_DATA.role}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end">
              {/* 5 Stars */}
              <div className="flex items-center gap-1 text-amber-400 text-sm mb-1">
                {"★★★★★"}
              </div>
              <span className="text-[10px] font-mono tracking-wider text-sky-300 uppercase font-bold">
                {TESTIMONIAL_DATA.badge}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
