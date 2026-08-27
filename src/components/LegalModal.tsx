import React from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      id="legal-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#141418] border border-[#5a67d8] max-w-2xl w-full max-h-[85vh] overflow-y-auto relative shadow-[0_0_40px_rgba(90,103,216,0.3)] my-auto p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#908f9f] hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8]">
          websquad legal documentation
        </span>
        <h2 className="font-syne text-2xl md:text-3xl font-bold text-white uppercase mt-1 mb-6">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h2>

        <div className="space-y-4 font-mono text-xs text-[#c6c5d5] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                <strong>1. Data Confidentiality & Non-Disclosure:</strong> All project submissions, architectural diagrams, repository access, and technical specifications shared with websquad are strictly protected under mutual NDA standards.
              </p>
              <p>
                <strong>2. Information Collection:</strong> We collect only necessary contact information and technical project details provided voluntarily via our project quote forms for the sole purpose of providing engineering proposals and service delivery.
              </p>
              <p>
                <strong>3. Telemetry & Analytics:</strong> We collect non-identifying aggregated performance metrics (such as page load speeds, Core Web Vitals, and edge response times) to maintain zero-latency service reliability.
              </p>
              <p>
                <strong>4. Third-Party Sharing:</strong> We do not sell, license, or distribute your data or technical roadmaps to any third-party marketing entities.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Engineering Engagements:</strong> All software architecture, design systems, and frontend engineering services performed by websquad are executed under custom Statements of Work (SOW) defining clear milestones, sprint deliverables, and code ownership.
              </p>
              <p>
                <strong>2. Intellectual Property:</strong> Upon completion of payment milestones, all custom software repositories, Figma component tokens, and technical documentation transfer 100% to the client.
              </p>
              <p>
                <strong>3. Service Level & Uptime:</strong> High-performance engineering deliverables are built and tested against strict type-safety, WCAG AA accessibility, and sub-100ms performance criteria as defined in project scope blueprints.
              </p>
              <p>
                <strong>4. Warranty & Support:</strong> Standard builds include a 30-day post-launch bug remediation warranty and zero-downtime deployment assistance.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-[#28282e] flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary font-mono text-xs font-semibold px-6 py-2.5 uppercase tracking-wider cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
