import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Activity, Zap, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onExploreWork }) => {
  const [latency, setLatency] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(14 + Math.random() * 8));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 md:px-16 text-center overflow-hidden pt-12 md:pt-16"
    >
      {/* Background glow and subtle cyber grid */}
      <div className="absolute inset-0 hero-glow -z-10 pointer-events-none" />
      <div className="absolute inset-0 hero-grid -z-20 pointer-events-none opacity-40" />

      {/* Main Hero Content */}
      <div className="max-w-[1050px] z-10 flex flex-col items-center gap-6 my-auto py-12">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#16161c] border border-[#2d2e36] text-[#bdc2ff] font-mono text-[11px] uppercase tracking-wider mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Accepting Q3 / Q4 High-Impact Builds</span>
        </div>

        {/* Display Title */}
        <h1
          id="hero-title"
          className="font-syne text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold text-[#faf7ff] leading-[1.08] tracking-tight uppercase max-w-5xl"
        >
          Engineering <br className="hidden sm:inline" />
          Digital Excellence
        </h1>

        {/* Subtitle */}
        <p
          id="hero-subtitle"
          className="font-mono text-sm sm:text-base md:text-lg text-[#c6c5d5] max-w-2xl leading-relaxed mt-2"
        >
          We build high-performance web applications tailored for ambitious CTOs and founders.
          Precision engineering meets avant-garde design.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
          <button
            onClick={onExploreWork}
            id="hero-view-work-btn"
            className="btn-primary font-mono text-xs sm:text-sm font-semibold px-8 py-4 uppercase tracking-wider flex items-center justify-center gap-3 cursor-pointer shadow-[0_0_20px_rgba(90,103,216,0.35)]"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenQuote}
            id="hero-book-quote-btn"
            className="btn-secondary font-mono text-xs sm:text-sm font-semibold px-8 py-4 uppercase tracking-wider flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>Book a Quote</span>
          </button>
        </div>

        {/* Live Systems Telemetry Bar */}
        <div className="mt-12 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
          <div className="bg-[#141418]/80 border border-[#28282e] p-3 flex items-center gap-3">
            <div className="p-2 bg-[#1f1f28] text-[#bdc2ff]">
              <Zap className="w-4 h-4 text-[#5a67d8]" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-[#908f9f] tracking-wider">Edge Latency</div>
              <div className="font-mono text-xs font-semibold text-white flex items-center gap-1.5">
                <span>{latency}ms P99</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>

          <div className="bg-[#141418]/80 border border-[#28282e] p-3 flex items-center gap-3">
            <div className="p-2 bg-[#1f1f28] text-[#bdc2ff]">
              <Activity className="w-4 h-4 text-[#5a67d8]" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-[#908f9f] tracking-wider">Core Web Vitals</div>
              <div className="font-mono text-xs font-semibold text-white">100 / 100</div>
            </div>
          </div>

          <div className="bg-[#141418]/80 border border-[#28282e] p-3 flex items-center gap-3">
            <div className="p-2 bg-[#1f1f28] text-[#bdc2ff]">
              <ShieldCheck className="w-4 h-4 text-[#5a67d8]" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-[#908f9f] tracking-wider">Type Safety</div>
              <div className="font-mono text-xs font-semibold text-white">Strict TypeScript</div>
            </div>
          </div>

          <div className="bg-[#141418]/80 border border-[#28282e] p-3 flex items-center gap-3">
            <div className="p-2 bg-[#1f1f28] text-[#bdc2ff]">
              <Terminal className="w-4 h-4 text-[#5a67d8]" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-[#908f9f] tracking-wider">Code Review</div>
              <div className="font-mono text-xs font-semibold text-white">Zero Tech Debt</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
