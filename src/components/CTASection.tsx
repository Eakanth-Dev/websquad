import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CTASectionProps {
  onOpenQuote: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenQuote }) => {
  return (
    <section
      id="cta-section"
      className="py-24 px-4 md:px-16 text-center max-w-[800px] mx-auto min-h-[50vh] flex flex-col justify-center items-center relative"
    >
      <div className="absolute inset-0 hero-glow -z-10 pointer-events-none opacity-60" />

      <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] block mb-3">
        Next Available Sprint Slot: Q3 / Q4
      </span>

      <h2
        id="cta-title"
        className="font-syne text-3xl sm:text-4xl md:text-5xl font-bold text-[#faf7ff] mb-8 leading-tight uppercase"
      >
        Ready to build something extraordinary?
      </h2>

      <p className="font-mono text-xs sm:text-sm text-[#c6c5d5] max-w-lg mb-8 leading-relaxed">
        Let&apos;s build an unshakeable, lightning-fast digital asset that gives your company an unfair technical advantage.
      </p>

      <button
        onClick={onOpenQuote}
        id="cta-book-quote-btn"
        className="btn-primary font-mono text-sm md:text-base font-semibold px-8 sm:px-10 py-4 sm:py-5 uppercase tracking-widest shadow-[0_0_25px_rgba(90,103,216,0.4)] hover:shadow-[0_0_35px_rgba(90,103,216,0.65)] flex items-center gap-3 cursor-pointer"
      >
        <span>Book a Project Quote</span>
        <ArrowUpRight className="w-5 h-5" />
      </button>
    </section>
  );
};
