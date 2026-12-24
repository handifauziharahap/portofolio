import React from 'react';
import { CONTACT_DATA } from '../data/portfolioData';

interface FooterProps {
  onCopy: (text: string, label: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onCopy }) => {
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/')) {
      target.src = './assets/' + target.src.split('/assets/')[1];
    } else if (target.src.includes('assets/')) {
      target.src = './public/assets/' + target.src.split('assets/')[1];
    }
  };

  return (
    <footer id="contact" className="py-16 sm:py-24 relative z-10 border-t border-blue-500/20 bg-[#050914]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-16">
          
          {/* Left Column: Glowing Royal Orb Accent & Bold Headline */}
          <div className="lg:col-span-4 flex flex-col">
            {/* Swirling Royal Neon Glow Ring */}
            <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-700 via-blue-500 to-sky-400 blur-xl opacity-75 animate-pulse"></div>
              <div className="relative w-24 h-24 rounded-full border-2 border-sky-400/90 shadow-[0_0_30px_rgba(56,189,248,0.7)] flex items-center justify-center bg-[#050914]">
                <span className="font-display text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                  HFH
                </span>
              </div>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white font-display leading-tight mb-4">
              {CONTACT_DATA.headlinePre} <br />
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-white bg-clip-text text-transparent">
                {CONTACT_DATA.headlineHighlight}
              </span> <br />
              {CONTACT_DATA.headlinePost}
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-sm mb-6">
              {CONTACT_DATA.status}
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-300 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping"></span>
              <span>Ready for Strategic Consultation</span>
            </div>
          </div>

          {/* Middle Column: LET'S CONNECT (Email, Phone/WhatsApp, Location) */}
          <div className="lg:col-span-4 flex flex-col glass-panel p-6 sm:p-8 rounded-2xl neon-border bg-[#0B152F]/90">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase mb-4">
              ✦ LET'S CONNECT
            </span>

            {/* Emails */}
            <div className="flex flex-col gap-3 mb-6">
              {CONTACT_DATA.emails.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-[#060D1E] border border-blue-500/25 group">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-mono font-semibold">{item.label}</span>
                    <a href={`mailto:${item.email}`} className="text-xs sm:text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                      {item.email}
                    </a>
                  </div>
                  <button 
                    onClick={() => onCopy(item.email, item.label)}
                    title="Copy Email"
                    className="p-2 rounded-lg bg-blue-950/70 hover:bg-blue-800 text-sky-300 hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Phone & WhatsApp */}
            <div className="p-3.5 rounded-xl bg-[#060D1E] border border-blue-500/25 mb-6 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-mono font-semibold">Phone / WhatsApp</span>
                <a href={CONTACT_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-bold text-sky-300 hover:underline">
                  {CONTACT_DATA.phoneIntl}
                </a>
              </div>
              <button 
                onClick={() => onCopy(CONTACT_DATA.phone, 'Phone number')}
                title="Copy Phone"
                className="p-2 rounded-lg bg-blue-950/70 hover:bg-blue-800 text-sky-300 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>

            {/* Domicile & Location */}
            <div className="flex items-start gap-3 text-xs text-slate-200">
              <svg className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span className="leading-relaxed">
                {CONTACT_DATA.location}
              </span>
            </div>
          </div>

          {/* Right Column: SCAN TO CONNECT ON WHATSAPP + Social Icons */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="glass-panel p-6 rounded-2xl neon-border flex flex-col items-center max-w-[280px] w-full text-center bg-[#0B152F]/90">
              <span className="text-[11px] font-mono font-bold tracking-widest text-slate-200 uppercase mb-3">
                SCAN TO CONNECT ON WHATSAPP
              </span>

              {/* Framed QR Code with Glowing Royal Neon Frame */}
              <a 
                href={CONTACT_DATA.whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative block p-2 rounded-xl bg-white border-2 border-sky-400/80 shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:shadow-[0_0_35px_rgba(56,189,248,0.7)] transition-all">
                <img 
                  src="./assets/whatsapp-qr.png" 
                  alt="Handi Fauzi Harahap WhatsApp QR" 
                  onError={handleImgError}
                  className="w-48 h-48 object-contain rounded-lg group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-x-0 bottom-3 text-center">
                  <span className="px-3.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-md">
                    Click / Scan QR
                  </span>
                </div>
              </a>

              {/* Circular Neon Social Icon Buttons */}
              <div className="flex items-center justify-center gap-3 mt-6">
                {/* WhatsApp */}
                <a 
                  href={CONTACT_DATA.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-panel border border-sky-400/40 hover:border-sky-400 hover:bg-blue-900/40 text-sky-400 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.3)] transition-all hover:scale-110"
                  title="WhatsApp">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </a>
                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-panel border border-blue-400/40 hover:border-blue-400 hover:bg-blue-900/40 text-blue-400 flex items-center justify-center shadow-[0_0_12px_rgba(37,99,235,0.3)] transition-all hover:scale-110"
                  title="LinkedIn">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                {/* Instagram */}
                <a 
                  href="https://www.instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-panel border border-sky-400/40 hover:border-sky-400 hover:bg-blue-900/40 text-sky-400 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.3)] transition-all hover:scale-110"
                  title="Instagram">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                {/* Email */}
                <a 
                  href={`mailto:${CONTACT_DATA.emails[0].email}`} 
                  className="w-10 h-10 rounded-full glass-panel border border-sky-400/40 hover:border-sky-400 hover:bg-blue-900/40 text-sky-400 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.3)] transition-all hover:scale-110"
                  title="Send Email">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-blue-500/20 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Handi Fauzi Harahap. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-sky-400 font-mono font-semibold">Royal Blue & Deep Navy Edition</span>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1 font-bold">
              <span>Back to Top</span>
              <svg className="w-3.5 h-3.5 -rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
