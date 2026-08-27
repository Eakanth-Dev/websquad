import React, { useState } from 'react';
import { LOGO_URL } from '../data/projects';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="top-navbar"
      className="fixed top-0 w-full z-50 bg-[#12131a]/85 backdrop-blur-xl border-b border-[#28282e] transition-all duration-200"
    >
      <div className="flex justify-between items-center h-20 px-4 md:px-16 max-w-[1440px] mx-auto">
        {/* Logo and Brand */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          id="nav-logo-btn"
        >
          <img
            src={LOGO_URL}
            alt="websquad logo"
            className="h-9 w-9 object-contain group-hover:scale-105 transition-transform duration-200"
            referrerPolicy="no-referrer"
          />
          <span className="font-syne text-2xl md:text-2xl font-bold text-[#bdc2ff] tracking-tight group-hover:text-white transition-colors">
            websquad
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo('work')}
            id="nav-link-work"
            className={`font-mono text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
              activeSection === 'work' ? 'text-[#bdc2ff] font-bold' : 'text-[#c6c5d5] hover:text-[#bdc2ff]'
            }`}
          >
            Work
          </button>
          <button
            onClick={() => scrollTo('stack')}
            id="nav-link-stack"
            className={`font-mono text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
              activeSection === 'stack' ? 'text-[#bdc2ff] font-bold' : 'text-[#c6c5d5] hover:text-[#bdc2ff]'
            }`}
          >
            Stack
          </button>
          <button
            onClick={() => scrollTo('services')}
            id="nav-link-services"
            className={`font-mono text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
              activeSection === 'services' ? 'text-[#bdc2ff] font-bold' : 'text-[#c6c5d5] hover:text-[#bdc2ff]'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => scrollTo('process')}
            id="nav-link-process"
            className={`font-mono text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
              activeSection === 'process' ? 'text-[#bdc2ff] font-bold' : 'text-[#c6c5d5] hover:text-[#bdc2ff]'
            }`}
          >
            Process
          </button>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenQuote}
            id="nav-cta-btn"
            className="btn-primary font-mono text-xs font-semibold px-6 py-3 uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(90,103,216,0.3)] hover:shadow-[0_0_20px_rgba(90,103,216,0.5)]"
          >
            <span>Book a Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          id="mobile-menu-toggle"
          className="md:hidden p-2 text-[#c6c5d5] hover:text-white cursor-pointer focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden bg-[#12131a] border-b border-[#28282e] px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <button
            onClick={() => scrollTo('work')}
            className="text-left font-mono text-sm uppercase tracking-wider text-[#c6c5d5] hover:text-[#bdc2ff] py-2 border-b border-[#28282e]/50 cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => scrollTo('stack')}
            className="text-left font-mono text-sm uppercase tracking-wider text-[#c6c5d5] hover:text-[#bdc2ff] py-2 border-b border-[#28282e]/50 cursor-pointer"
          >
            Tech Stack
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="text-left font-mono text-sm uppercase tracking-wider text-[#c6c5d5] hover:text-[#bdc2ff] py-2 border-b border-[#28282e]/50 cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => scrollTo('process')}
            className="text-left font-mono text-sm uppercase tracking-wider text-[#c6c5d5] hover:text-[#bdc2ff] py-2 border-b border-[#28282e]/50 cursor-pointer"
          >
            Our Process
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="btn-primary font-mono text-xs font-semibold px-6 py-4 uppercase tracking-wider text-center mt-2 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Book a Project Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
};
