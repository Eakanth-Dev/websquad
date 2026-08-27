import React, { useState } from 'react';
import { TECH_STACK } from '../data/techStack';
import { TechStackItem } from '../types';
import { Code2, Terminal, Palette, Layers, CheckCircle2, X } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechStackItem | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'react':
        return <Code2 className="w-10 h-10 text-[#bdc2ff] group-hover:text-[#5a67d8] transition-colors" />;
      case 'terminal':
        return <Terminal className="w-10 h-10 text-[#bdc2ff] group-hover:text-[#5a67d8] transition-colors" />;
      case 'css':
        return (
          <span className="font-syne text-2xl font-black text-[#bdc2ff] group-hover:text-[#5a67d8] transition-colors">
            CSS
          </span>
        );
      case 'figma':
        return <Palette className="w-10 h-10 text-[#bdc2ff] group-hover:text-[#5a67d8] transition-colors" />;
      default:
        return <Layers className="w-10 h-10 text-[#bdc2ff] group-hover:text-[#5a67d8] transition-colors" />;
    }
  };

  return (
    <section
      id="stack"
      className="py-20 bg-[#12131a] border-y border-[#28282e] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-16">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] block mb-1">
            Zero-Compromise Tooling
          </span>
          <h2 className="font-syne text-2xl sm:text-3xl md:text-4xl font-bold text-[#faf7ff] uppercase tracking-wide">
            Modern Stack. Exceptional Results.
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#908f9f] mt-2 max-w-xl mx-auto">
            Click any core technology to inspect our architecture benchmarks and engineering standards.
          </p>
        </div>

        {/* 4 Bento Tech Stack Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {TECH_STACK.map((tech) => (
            <button
              key={tech.id}
              onClick={() => setSelectedTech(tech)}
              id={`tech-card-${tech.id}`}
              className="bento-card p-6 flex flex-col items-center justify-center text-center gap-4 h-44 group hover:shadow-[0_0_20px_rgba(90,103,216,0.25)] hover:border-[#5a67d8] cursor-pointer focus:outline-none transition-all duration-300"
            >
              <div className="h-12 flex items-center justify-center">
                {getIcon(tech.iconType)}
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#c6c5d5] group-hover:text-[#bdc2ff] transition-colors">
                {tech.name}
              </span>
              <span className="font-mono text-[10px] text-[#5a67d8] opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Spec →
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Inspection Modal for Tech Stack */}
        {selectedTech && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#16161c] border border-[#5a67d8] max-w-xl w-full p-6 md:p-8 relative shadow-[0_0_40px_rgba(90,103,216,0.3)]">
              <button
                onClick={() => setSelectedTech(null)}
                className="absolute top-4 right-4 p-2 text-[#908f9f] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[#12131a] border border-[#28282e]">
                  {getIcon(selectedTech.iconType)}
                </div>
                <div>
                  <span className="chip text-[10px]">{selectedTech.role}</span>
                  <h3 className="font-syne text-2xl font-bold text-white mt-1">
                    {selectedTech.name}
                  </h3>
                </div>
              </div>

              <p className="font-mono text-xs md:text-sm text-[#c6c5d5] leading-relaxed mb-6">
                {selectedTech.description}
              </p>

              <div className="border-t border-[#28282e] pt-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#bdc2ff] mb-3">
                  Engineering Standards & Advantages
                </h4>
                <div className="space-y-2.5">
                  {selectedTech.advantages.map((adv, i) => (
                    <div key={i} className="flex items-start gap-2.5 font-mono text-xs text-[#908f9f]">
                      <CheckCircle2 className="w-4 h-4 text-[#5a67d8] shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#28282e] flex justify-end">
                <button
                  onClick={() => setSelectedTech(null)}
                  className="btn-primary font-mono text-xs font-semibold px-6 py-2.5 uppercase tracking-wider cursor-pointer"
                >
                  Close Spec
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
