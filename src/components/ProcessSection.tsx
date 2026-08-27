import React from 'react';
import { GitBranch, Cpu, Gauge, Rocket } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: GitBranch,
      title: 'Architecture RFC',
      desc: 'We draft a comprehensive Technical Architecture RFC specifying API contracts, data stores, state synchronization, and latency budgets.',
    },
    {
      step: '02',
      icon: Cpu,
      title: 'Precision Sprint',
      desc: 'Rapid weekly builds with strict TypeScript type systems, component tokens, and automated unit/integration test coverage.',
    },
    {
      step: '03',
      icon: Gauge,
      title: 'Stress & Edge Tuning',
      desc: 'Flamegraph profiling under load, bundle size pruning, WebGL/WebWorker acceleration, and edge caching configuration.',
    },
    {
      step: '04',
      icon: Rocket,
      title: 'Zero-Downtime Launch',
      desc: 'Automated CI/CD deployment, RUM observability telemetry, documentation handover, and continuous uptime guarantee.',
    },
  ];

  return (
    <section id="process" className="py-20 bg-[#12131a] border-t border-[#28282e] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16">
        <div className="mb-12 border-b border-[#28282e] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8] block mb-1">
              Methodology
            </span>
            <h2 className="font-syne text-3xl md:text-4xl font-bold text-[#bdc2ff] uppercase tracking-wide">
              Engineering Protocol
            </h2>
          </div>
          <div className="font-mono text-xs text-[#908f9f]">
            Sprint cadence: 2-week iterations with continuous previews
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bento-card p-6 flex flex-col justify-between h-full group hover:border-[#5a67d8] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-syne text-2xl font-bold text-[#5a67d8]">
                      {item.step}
                    </span>
                    <div className="p-2 bg-[#1b1b22] text-[#bdc2ff] border border-[#28282e]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-syne text-lg font-bold text-white mb-2 group-hover:text-[#bdc2ff] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#908f9f] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#28282e] font-mono text-[10px] text-[#5a67d8] uppercase tracking-wider">
                  Stage {item.step} Verified
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
