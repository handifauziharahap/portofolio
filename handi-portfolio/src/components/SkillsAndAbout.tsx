import React from 'react';
import { SKILLS_DATA } from '../data/portfolioData';

interface SkillsAndAboutProps {
  lang: 'en' | 'id';
  onOpenCareer: () => void;
}

export const SkillsAndAbout: React.FC<SkillsAndAboutProps> = ({ lang, onOpenCareer }) => {
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/')) {
      target.src = './assets/' + target.src.split('/assets/')[1];
    } else if (target.src.includes('assets/')) {
      target.src = './public/assets/' + target.src.split('assets/')[1];
    }
  };

  return (
    <section id="skills" className="py-16 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: MY SKILLS (8 Dark Glass Icon Badges) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
              <span>✦</span>
              <span>04. MY SKILLS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white font-display mb-3">
              TOOLS & TECHNOLOGIES I USE
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mb-8 max-w-md font-sans">
              {lang === 'en' 
                ? 'Specialized software, generative AI engines, and enterprise platforms to streamline daily ops.'
                : 'Perangkat lunak pilihan, mesin AI generatif, dan sistem enterprise untuk otomatisasi kerja.'}
            </p>

            {/* 8 Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILLS_DATA.map((skill) => (
                <div 
                  key={skill.id}
                  className="p-4 rounded-xl glass-panel border border-blue-500/25 hover:border-sky-400/60 hover:bg-[#0E1A38] transition-all duration-300 flex items-center gap-3.5 group bg-[#0B152F]/80">
                  <div 
                    style={{ borderColor: skill.color + '50', background: skill.color + '20' }}
                    className="w-11 h-11 rounded-lg border flex items-center justify-center text-sky-300 shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <span className="text-xs font-bold font-mono">✦</span>
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs sm:text-sm font-extrabold text-white tracking-wide truncate group-hover:text-sky-300 transition-colors font-display">
                      {skill.name}
                    </span>
                    <span className="text-[11px] text-slate-300 truncate font-sans">
                      {skill.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Competency tags */}
            <div className="mt-8 pt-6 border-t border-blue-500/20 flex flex-wrap gap-2">
              {["Supply Chain", "Budgeting & Pricing", "HSE Compliance", "Cross-Functional Leadership", "B2B Negotiations", "Prompt Engineering"].map((tag, i) => (
                <span key={i} className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-[#0B152F] text-slate-200 border border-blue-500/30">
                  ✦ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: ABOUT ME (Bio, Inverted Signature, Card Portrait) */}
          <div id="about" className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-widest uppercase mb-2">
              <span>✦</span>
              <span>05. ABOUT ME</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white font-display mb-6">
              HONEST, SHARP & SOLUTION-ORIENTED
            </h2>

            {/* About Content Card with Portrait side-by-side */}
            <div className="p-6 sm:p-8 rounded-2xl glass-panel neon-border relative overflow-hidden bg-[#0B152F]/90 shadow-xl shadow-black/40">
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                
                {/* Secondary Portrait Framed Card (about-portrait.png) - Clear, Stable, Bright */}
                <div className="w-full sm:w-48 h-60 rounded-xl overflow-hidden relative shrink-0 border-2 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.35)] bg-[#070D1F]">
                  <img 
                    src="./assets/about-portrait.png" 
                    alt="Handi Fauzi Harahap Working" 
                    onError={handleImgError}
                    className="w-full h-full object-cover object-center filter brightness-100 contrast-105 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F] via-transparent to-transparent opacity-40"></div>
                  <div className="absolute bottom-2 inset-x-2 text-center text-[10px] font-extrabold text-sky-300 bg-black/75 py-1.5 rounded-md backdrop-blur-sm border border-blue-500/30 font-display">
                    Bogor, Indonesia
                  </div>
                </div>

                {/* Bio Paragraph */}
                <div className="flex flex-col flex-1">
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans mb-4">
                    {lang === 'en' ? (
                      <>
                        I am a <strong className="text-white font-bold">Business Management & Digital Marketing Specialist</strong> based in Bogor, Indonesia, with over 10 years of leadership experience spanning national geothermal energy projects, agribusiness expansion, and multi-venture management. With an honest, sharp, and solution-oriented approach, I help businesses streamline daily operations, implement practical AI and workflow automations, and execute data-driven marketing strategies that deliver sustainable revenue.
                      </>
                    ) : (
                      <>
                        Saya adalah <strong className="text-white font-bold">Spesialis Manajemen Bisnis & Pemasaran Digital</strong> berbasis di Bogor dengan pengalaman lebih dari 10 tahun memimpin proyek energi nasional, ekspansi agribisnis, hingga pengelolaan ekosistem multi-usaha. Dengan pendekatan yang jujur, tajam, dan berorientasi solusi, saya membantu bisnis merapikan operasional harian, menerapkan otomasi berbasis AI, dan menjalankan strategi pemasaran terukur.
                      </>
                    )}
                  </p>

                  {/* Signature */}
                  <div className="mt-2 flex items-center justify-between border-t border-blue-500/20 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase">
                        Executive Sign-off:
                      </span>
                      <span className="text-xs font-bold text-white font-display">Handi Fauzi Harahap</span>
                    </div>
                    <img 
                      src="./assets/signature.png" 
                      alt="Signature of Handi Fauzi Harahap" 
                      onError={handleImgError}
                      className="h-14 w-auto object-contain signature-white"
                    />
                  </div>
                </div>

              </div>

              {/* Secondary CTA Button: CAREER & EDUCATION */}
              <div className="mt-6 pt-5 border-t border-blue-500/20 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">
                  IPB University Alum & BUMN Project Manager
                </span>
                <button 
                  onClick={onOpenCareer}
                  className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(56,189,248,0.7)] transition-all">
                  <span>{lang === 'en' ? 'CAREER & EDUCATION →' : 'KARIER & PENDIDIKAN →'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
