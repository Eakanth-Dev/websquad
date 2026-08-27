import React from 'react';
import { Project } from '../types';
import { X, ArrowUpRight, CheckCircle2, Shield, Zap, Cpu } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onBookSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onBookSimilar,
}) => {
  if (!project) return null;

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="project-modal-content"
        className="bg-[#141418] border border-[#5a67d8] max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-[0_0_50px_rgba(90,103,216,0.35)] my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-project-modal-btn"
          className="absolute top-4 right-4 z-20 p-2 bg-[#12131a]/80 hover:bg-[#5a67d8] text-white border border-[#28282e] transition-colors cursor-pointer"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 md:h-80 w-full overflow-hidden bg-[#202027]">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/50 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
            <div className="flex gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
              <span className="font-mono text-xs text-[#908f9f] self-center ml-auto">
                Year: {project.year} • Client: {project.client}
              </span>
            </div>
            <h2 className="font-syne text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Key Metrics Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#18181f] p-4 border border-[#28282e]">
            {project.metrics.map((metric, i) => (
              <div key={i} className="text-center">
                <div className="font-mono text-[10px] uppercase text-[#908f9f] tracking-wider mb-1">
                  {metric.label}
                </div>
                <div className="font-syne text-lg md:text-xl font-bold text-[#bdc2ff]">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] mb-2 font-semibold flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#5a67d8]" />
              <span>Architectural Overview</span>
            </h3>
            <p className="font-mono text-xs sm:text-sm text-[#c6c5d5] leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Key Engineering Pillars */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] mb-3 font-semibold flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#5a67d8]" />
              <span>Engineering Highlights & Optimization</span>
            </h3>
            <div className="space-y-2.5">
              {project.architecture.map((arch, i) => (
                <div key={i} className="flex items-start gap-2.5 font-mono text-xs text-[#908f9f] bg-[#18181f]/60 p-2.5 border border-[#28282e]/80">
                  <CheckCircle2 className="w-4 h-4 text-[#5a67d8] shrink-0 mt-0.5" />
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] mb-3 font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#5a67d8]" />
              <span>Technology Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-[#1b1b22] border border-[#28282e] text-xs font-mono text-[#c6c5d5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Outcome & CTA */}
          <div className="pt-6 border-t border-[#28282e] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-mono text-xs text-[#908f9f] max-w-sm">
              <strong className="text-[#bdc2ff]">Business Impact:</strong> {project.outcome}
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  onClose();
                  onBookSimilar(project.title);
                }}
                className="btn-primary font-mono text-xs font-semibold px-6 py-3 uppercase tracking-wider flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
              >
                <span>Request Similar Build</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
