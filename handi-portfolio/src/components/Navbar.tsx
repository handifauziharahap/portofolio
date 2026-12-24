import React, { useState } from 'react';
import { HERO_DATA } from '../data/portfolioData';

interface NavbarProps {
  lang: 'en' | 'id';
  setLang: (lang: 'en' | 'id') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-blue-500/20 shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left Brand Monogram & Title */}
        <a href="#" className="flex items-center gap-3.5 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 via-blue-500 to-sky-400 p-[1.5px] shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:shadow-[0_0_25px_rgba(56,189,248,0.7)] transition-all duration-300">
            <div className="w-full h-full bg-[#050914] rounded-[10px] flex items-center justify-center">
              <span className="font-display tracking-wider text-xl font-black bg-gradient-to-r from-blue-400 via-sky-300 to-white bg-clip-text text-transparent">
                {HERO_DATA.monogram}
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-black tracking-tight text-white group-hover:text-sky-300 transition-colors uppercase font-display">
              {HERO_DATA.name}
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-wider text-slate-300 uppercase font-semibold font-sans">
              {HERO_DATA.title}
            </span>
          </div>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-200">
          <a href="#featured-work" className="hover:text-sky-400 transition-colors">Featured Work</a>
          <a href="#skills" className="hover:text-sky-400 transition-colors">Skills</a>
          <a href="#about" className="hover:text-sky-400 transition-colors">About Me</a>
          <a href="#process" className="hover:text-sky-400 transition-colors">Process</a>
          <a href="#testimonials" className="hover:text-sky-400 transition-colors">Testimonial</a>
          <a href="#contact" className="hover:text-sky-400 transition-colors">Contact</a>
        </nav>

        {/* Right Side Status & Language Switcher */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Toggle */}
          <div className="flex items-center rounded-full bg-[#0B152F] border border-blue-500/30 p-1 text-xs">
            <button 
              onClick={() => setLang('en')} 
              className={`px-3 py-1 rounded-full font-bold transition-all ${lang === 'en' ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}>
              EN
            </button>
            <button 
              onClick={() => setLang('id')} 
              className={`px-3 py-1 rounded-full font-bold transition-all ${lang === 'id' ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}>
              ID
            </button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B152F]/90 border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.25)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400"></span>
            </span>
            <span className="text-[10px] font-bold tracking-widest text-sky-300 uppercase">
              Available for Consulting
            </span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#0B152F] border border-blue-500/30 text-white focus:outline-none"
            aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-blue-500/20 px-6 py-5 flex flex-col gap-4 text-sm font-bold uppercase tracking-wider text-slate-100">
          <a href="#featured-work" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Featured Work</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">My Skills</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">About Me</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Work Process</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Testimonials</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400">Contact</a>
          <div className="pt-3 border-t border-blue-500/20 flex items-center justify-between">
            <span className="text-xs text-slate-300">Language:</span>
            <div className="flex gap-2">
              <button onClick={() => setLang('en')} className={`px-3 py-1 rounded text-xs font-bold ${lang === 'en' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>English</button>
              <button onClick={() => setLang('id')} className={`px-3 py-1 rounded text-xs font-bold ${lang === 'id' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>Indonesia</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
