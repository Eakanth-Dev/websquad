import React from 'react';
import { SERVICES } from '../data/services';
import { ArrowRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuote }) => {
  return (
    <section id="services" className="py-20 px-4 md:px-16 max-w-[1440px] mx-auto scroll-mt-20">
      <div className="mb-12 border-b border-[#28282e] pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] block mb-1">
          Capability Matrix
        </span>
        <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#bdc2ff] uppercase tracking-wide">
          Our Services
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="bento-card p-6 md:p-8 flex flex-col justify-between group hover:border-[#5a67d8] transition-all duration-300 relative"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-syne text-2xl font-extrabold text-[#5a67d8]">
                  {service.number}
                </span>
                <span className="chip text-[10px]">Production Grade</span>
              </div>

              <h3 className="font-syne text-xl font-bold text-[#faf7ff] group-hover:text-[#bdc2ff] transition-colors mb-3">
                {service.title}
              </h3>

              <p className="font-mono text-xs md:text-sm text-[#908f9f] leading-relaxed mb-6">
                {service.fullDesc}
              </p>

              <div className="space-y-2.5 mb-6 pt-4 border-t border-[#28282e]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#bdc2ff] font-semibold">
                  Core Engineering Capabilities:
                </div>
                {service.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-mono text-[#c6c5d5]">
                    <Check className="w-3.5 h-3.5 text-[#5a67d8] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#28282e] flex flex-col gap-3">
              <div className="font-mono text-[11px] text-[#908f9f]">
                <span className="text-white font-semibold">Target Fit:</span> {service.idealFor}
              </div>
              <button
                onClick={onOpenQuote}
                className="btn-secondary font-mono text-xs font-semibold py-3 px-4 uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer mt-2 group-hover:bg-[#5a67d8] group-hover:text-white"
              >
                <span>Request {service.number} Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
