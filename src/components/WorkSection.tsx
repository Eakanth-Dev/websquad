import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filterCategories = ['ALL', 'SAAS', 'FINTECH', 'E-COMMERCE', 'INFRASTRUCTURE'];

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    return p.tags.includes(selectedFilter);
  });

  return (
    <section id="work" className="py-20 px-4 md:px-16 max-w-[1440px] mx-auto scroll-mt-20">
      {/* Header with Title & Filter Tabs */}
      <div className="mb-10 border-b border-[#28282e] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] block mb-1">
            Featured Engineering
          </span>
          <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#bdc2ff] uppercase tracking-wide">
            Our Work
          </h2>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`font-mono text-[11px] font-semibold px-3 py-1.5 uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-[#5a67d8] text-white shadow-[0_0_12px_rgba(90,103,216,0.4)]'
                  : 'bg-[#16161c] text-[#908f9f] hover:text-[#bdc2ff] border border-[#28282e]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px] md:auto-rows-[320px]">
        {/* Project 1: Nova Core Platform (Large 8-col card) */}
        {filteredProjects.some((p) => p.id === 'nova-core') && (
          <article
            id="case-study-nova-core"
            onClick={() => onSelectProject(PROJECTS.find((p) => p.id === 'nova-core')!)}
            className="bento-card bento-card-accent md:col-span-8 md:row-span-2 relative group overflow-hidden flex flex-col cursor-pointer transition-all duration-300"
          >
            {/* Image Container */}
            <div className="h-2/3 md:h-3/4 w-full bg-[#202027] relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-85"
                style={{
                  backgroundImage: `url('${PROJECTS[0].image}')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-[#141417]/40 to-transparent" />

              {/* Hover Badge */}
              <div className="absolute top-4 right-4 bg-[#12131a]/85 backdrop-blur-md border border-[#28282e] px-3 py-1.5 font-mono text-[11px] text-[#bdc2ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
                <span>Inspect Blueprint</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-end z-10 bg-[#141417]">
              <div className="flex items-center gap-2 mb-3">
                <span className="chip">SAAS</span>
                <span className="chip">FINTECH</span>
                <span className="ml-auto font-mono text-xs text-[#908f9f] hidden sm:inline">
                  Client: Nova Capital
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-syne text-2xl md:text-3xl font-bold text-[#faf7ff] group-hover:text-[#bdc2ff] transition-colors">
                  Nova Core Platform
                </h3>
                <span className="font-mono text-xs text-[#5a67d8] font-semibold hidden md:inline-flex items-center gap-1">
                  <span>-68% Latency</span>
                </span>
              </div>
              <p className="font-mono text-xs md:text-sm text-[#908f9f] mt-2 line-clamp-2">
                Ultra-low latency institutional trading interface & portfolio engine with zero-allocation WebWorker serialization.
              </p>
            </div>
          </article>
        )}

        {/* Project 2: Aura Protocol (4-col card) */}
        {filteredProjects.some((p) => p.id === 'aura-protocol') && (
          <article
            id="case-study-aura-protocol"
            onClick={() => onSelectProject(PROJECTS.find((p) => p.id === 'aura-protocol')!)}
            className="bento-card md:col-span-4 md:row-span-1 relative group overflow-hidden flex flex-col cursor-pointer transition-all duration-300"
          >
            <div className="absolute inset-0 bg-[#202027]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-65"
                style={{
                  backgroundImage: `url('${PROJECTS[1].image}')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-[#141417]/60 to-transparent" />
            </div>

            {/* Hover Badge */}
            <div className="absolute top-4 right-4 bg-[#12131a]/85 backdrop-blur-md border border-[#28282e] px-2.5 py-1 font-mono text-[10px] text-[#bdc2ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 z-20">
              <span>View Case</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>

            <div className="p-6 flex-grow flex flex-col justify-end z-10 relative">
              <div className="mb-2">
                <span className="chip">E-COMMERCE</span>
              </div>
              <h3 className="font-syne text-xl md:text-2xl font-bold text-[#faf7ff] group-hover:text-[#bdc2ff] transition-colors">
                Aura Protocol
              </h3>
              <p className="font-mono text-xs text-[#908f9f] mt-1 line-clamp-1">
                Brutalist luxury mobile commerce with edge SSR and instant checkout.
              </p>
            </div>
          </article>
        )}

        {/* Project 3: Nexus Sync (4-col card) */}
        {filteredProjects.some((p) => p.id === 'nexus-sync') && (
          <article
            id="case-study-nexus-sync"
            onClick={() => onSelectProject(PROJECTS.find((p) => p.id === 'nexus-sync')!)}
            className="bento-card md:col-span-4 md:row-span-1 relative group overflow-hidden flex flex-col cursor-pointer transition-all duration-300"
          >
            <div className="absolute inset-0 bg-[#202027]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-65"
                style={{
                  backgroundImage: `url('${PROJECTS[2].image}')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-[#141417]/60 to-transparent" />
            </div>

            {/* Hover Badge */}
            <div className="absolute top-4 right-4 bg-[#12131a]/85 backdrop-blur-md border border-[#28282e] px-2.5 py-1 font-mono text-[10px] text-[#bdc2ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 z-20">
              <span>View Case</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>

            <div className="p-6 flex-grow flex flex-col justify-end z-10 relative">
              <div className="mb-2">
                <span className="chip">INFRASTRUCTURE</span>
              </div>
              <h3 className="font-syne text-xl md:text-2xl font-bold text-[#faf7ff] group-hover:text-[#bdc2ff] transition-colors">
                Nexus Sync
              </h3>
              <p className="font-mono text-xs text-[#908f9f] mt-1 line-clamp-1">
                Distributed cluster telemetry & mesh controller for 50,000+ nodes.
              </p>
            </div>
          </article>
        )}
      </div>

      {/* Case Study Callout Banner */}
      <div className="mt-8 p-6 bg-[#16161c] border border-[#28282e] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-left">
          <div className="p-2 bg-[#5a67d8]/10 text-[#bdc2ff] border border-[#5a67d8]/30">
            <Sparkles className="w-5 h-5 text-[#bdc2ff]" />
          </div>
          <div>
            <div className="font-syne text-base font-bold text-white">Need custom architecture for your product?</div>
            <div className="font-mono text-xs text-[#908f9f]">We review repositories and deliver technical roadmaps within 48 hours.</div>
          </div>
        </div>
        <button
          onClick={() => onSelectProject(PROJECTS[0])}
          className="font-mono text-xs font-semibold px-4 py-2.5 border border-[#5a67d8] text-[#bdc2ff] hover:bg-[#5a67d8] hover:text-white transition-colors uppercase tracking-wider shrink-0 cursor-pointer"
        >
          Explore Case Study Breakdown
        </button>
      </div>
    </section>
  );
};
