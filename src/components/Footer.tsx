import React from 'react';
import { LOGO_URL } from '../data/projects';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenQuote }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="main-footer"
      className="bg-[#12131a] w-full border-t border-[#28282e] py-16 px-4 md:px-16"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand column */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src={LOGO_URL}
              alt="websquad logo"
              className="h-7 w-7 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-syne text-2xl font-bold text-[#bdc2ff] block">
              websquad
            </span>
          </div>
          <p className="font-mono text-xs text-[#908f9f] leading-relaxed">
            © 2024 websquad. High-performance engineering.
          </p>
          <div className="mt-4 font-mono text-[11px] text-[#5a67d8]">
            Designed for ambitious CTOs & founders worldwide.
          </div>
        </div>

        {/* Navigation column */}
        <div className="flex flex-col gap-2">
          <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-2 font-semibold">
            Navigation
          </h4>
          <button
            onClick={() => scrollTo('services')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => scrollTo('work')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => scrollTo('stack')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Stack
          </button>
          <button
            onClick={() => scrollTo('process')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Process
          </button>
        </div>

        {/* Contact / Inquiries column */}
        <div className="flex flex-col gap-2">
          <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-2 font-semibold">
            Engagements
          </h4>
          <button
            onClick={onOpenQuote}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Book a Project Quote
          </button>
          <a
            href="mailto:contact@websquad.dev"
            className="font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            contact@websquad.dev
          </a>
          <span className="font-mono text-[11px] text-[#5a67d8]">
            SLA Response: Within 12 Hours
          </span>
        </div>

        {/* Legal column */}
        <div className="flex flex-col gap-2">
          <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-2 font-semibold">
            Legal
          </h4>
          <button
            onClick={() => onOpenLegal('privacy')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onOpenLegal('terms')}
            className="text-left font-mono text-xs text-[#908f9f] hover:text-[#bdc2ff] transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </footer>
  );
};
