import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Sparkles, Copy, CheckCheck } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectContext?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialProjectContext,
}) => {
  const [projectType, setProjectType] = useState<string>('saas');
  const [budgetTier, setBudgetTier] = useState<string>('growth');
  const [timeline, setTimeline] = useState<string>('standard');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Real-Time WebSockets',
    'Custom Design System & Tokens',
    'Strict TypeScript & Type Safety',
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProjectContext) {
      setFormData((prev) => ({
        ...prev,
        details: `Inquiring about engineering similar to: ${initialProjectContext}`,
      }));
    }
  }, [initialProjectContext]);

  if (!isOpen) return null;

  const projectTypes = [
    { id: 'saas', label: 'Full-Stack SaaS Platform', desc: 'Trading, analytics, multi-tenant app' },
    { id: 'ecommerce', label: 'High-Perf E-Commerce', desc: 'Edge SSR, headless cart, luxury UI' },
    { id: 'infrastructure', label: 'Telemetry & Real-Time Engine', desc: 'Clusters, WebSockets, WebGL' },
    { id: 'audit', label: 'Performance Audit & Refactor', desc: 'Eliminate latency & tech debt' },
    { id: 'design', label: 'Avant-Garde Design System', desc: 'Figma tokens + React component library' },
  ];

  const budgetOptions = [
    { id: 'seed', label: '$15k - $30k', sub: 'Targeted MVP / Performance Sprint' },
    { id: 'growth', label: '$30k - $60k', sub: 'Comprehensive Production Platform' },
    { id: 'enterprise', label: '$60k+', sub: 'Mission-Critical Distributed System' },
  ];

  const timelineOptions = [
    { id: 'rapid', label: '2 - 4 Weeks', sub: 'Rapid Accelerator Sprint' },
    { id: 'standard', label: '6 - 8 Weeks', sub: 'Standard End-to-End Build' },
    { id: 'quarterly', label: 'Quarterly Retainer', sub: 'Dedicated Staff Engineering Pod' },
  ];

  const availableFeatures = [
    'Real-Time WebSockets',
    'Custom Design System & Tokens',
    'Strict TypeScript & Type Safety',
    'WebGL / Hardware Acceleration',
    'Sub-100ms Edge Global Caching',
    'Automated CI/CD & Test Pipelines',
    'Zero-Downtime Migration Plan',
  ];

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `WS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(newId);
    setSubmitted(true);
  };

  const handleCopySummary = () => {
    const summary = `websquad Project Scope Request [${ticketId}]
Client: ${formData.name} (${formData.role || 'Leader'})
Company: ${formData.company || 'Confidential'}
Email: ${formData.email}
Project Type: ${projectTypes.find((p) => p.id === projectType)?.label}
Budget Tier: ${budgetOptions.find((b) => b.id === budgetTier)?.label}
Target Timeline: ${timelineOptions.find((t) => t.id === timeline)?.label}
Selected Architectural Features:
${selectedFeatures.map((f) => `- ${f}`).join('\n')}
Brief: ${formData.details || 'Standard sprint request'}`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', role: '', details: '' });
  };

  return (
    <div
      id="quote-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="quote-modal-content"
        className="bg-[#141418] border border-[#5a67d8] max-w-2xl w-full max-h-[92vh] overflow-y-auto relative shadow-[0_0_50px_rgba(90,103,216,0.35)] my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-quote-modal-btn"
          className="absolute top-4 right-4 z-20 p-2 bg-[#12131a]/80 hover:bg-[#5a67d8] text-white border border-[#28282e] transition-colors cursor-pointer"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          /* Confirmation View */
          <div className="p-8 md:p-10 text-center space-y-6">
            <div className="w-16 h-16 bg-[#5a67d8]/20 border border-[#5a67d8] text-[#bdc2ff] flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 text-[#bdc2ff]" />
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8]">
                Inquiry Logged Successfully
              </span>
              <h3 className="font-syne text-3xl font-bold text-white mt-1 uppercase">
                Proposal Blueprint Generated
              </h3>
            </div>

            <div className="bg-[#18181f] border border-[#28282e] p-6 text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-[#28282e] pb-2">
                <span className="text-[#908f9f]">Reference Ticket:</span>
                <span className="text-[#bdc2ff] font-bold">{ticketId}</span>
              </div>
              <div className="flex justify-between border-b border-[#28282e] pb-2">
                <span className="text-[#908f9f]">Lead Contact:</span>
                <span className="text-white">{formData.name} ({formData.email})</span>
              </div>
              <div className="flex justify-between border-b border-[#28282e] pb-2">
                <span className="text-[#908f9f]">Project Scope:</span>
                <span className="text-white">{projectTypes.find((p) => p.id === projectType)?.label}</span>
              </div>
              <div className="flex justify-between border-b border-[#28282e] pb-2">
                <span className="text-[#908f9f]">Estimated Sprint:</span>
                <span className="text-white">{timelineOptions.find((t) => t.id === timeline)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#908f9f]">Target Investment:</span>
                <span className="text-[#bdc2ff] font-bold">{budgetOptions.find((b) => b.id === budgetTier)?.label}</span>
              </div>
            </div>

            <p className="font-mono text-xs text-[#908f9f] leading-relaxed">
              Our lead systems architect is reviewing your specifications. You will receive an architecture diagram RFC and formal sprint schedule within <strong>12 hours</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={handleCopySummary}
                className="btn-secondary font-mono text-xs font-semibold py-3 px-6 uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <CheckCheck className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Scope Brief'}</span>
              </button>
              <button
                onClick={handleReset}
                className="btn-primary font-mono text-xs font-semibold py-3 px-6 uppercase tracking-wider cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#5a67d8]">
                Direct Engineering Intake
              </span>
              <h2 className="font-syne text-2xl sm:text-3xl font-bold text-white uppercase mt-1">
                Book a Project Quote
              </h2>
              <p className="font-mono text-xs text-[#908f9f] mt-1">
                Tailored for CTOs, product leaders, and ambitious founders.
              </p>
            </div>

            {/* 1. Project Type Selector */}
            <div>
              <label className="font-mono text-xs uppercase tracking-wider text-[#bdc2ff] font-semibold block mb-2">
                1. Project Category
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {projectTypes.map((type) => (
                  <button
                    type="button"
                    key={type.id}
                    onClick={() => setProjectType(type.id)}
                    className={`p-3 text-left border transition-all cursor-pointer ${
                      projectType === type.id
                        ? 'bg-[#1e1e28] border-[#5a67d8] shadow-[0_0_12px_rgba(90,103,216,0.25)]'
                        : 'bg-[#18181f] border-[#28282e] hover:border-[#383842]'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-white">{type.label}</div>
                    <div className="font-mono text-[10px] text-[#908f9f] mt-0.5">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Budget & Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#bdc2ff] font-semibold block mb-2">
                  2. Budget Tier
                </label>
                <div className="space-y-2">
                  {budgetOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setBudgetTier(opt.id)}
                      className={`w-full p-2.5 text-left border transition-all cursor-pointer ${
                        budgetTier === opt.id
                          ? 'bg-[#1e1e28] border-[#5a67d8]'
                          : 'bg-[#18181f] border-[#28282e]'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold text-[#bdc2ff]">{opt.label}</div>
                      <div className="font-mono text-[10px] text-[#908f9f]">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#bdc2ff] font-semibold block mb-2">
                  3. Target Timeline
                </label>
                <div className="space-y-2">
                  {timelineOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setTimeline(opt.id)}
                      className={`w-full p-2.5 text-left border transition-all cursor-pointer ${
                        timeline === opt.id
                          ? 'bg-[#1e1e28] border-[#5a67d8]'
                          : 'bg-[#18181f] border-[#28282e]'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold text-[#bdc2ff]">{opt.label}</div>
                      <div className="font-mono text-[10px] text-[#908f9f]">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Architectural Requirements */}
            <div>
              <label className="font-mono text-xs uppercase tracking-wider text-[#bdc2ff] font-semibold block mb-2">
                4. Architecture Features Required
              </label>
              <div className="flex flex-wrap gap-2">
                {availableFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <button
                      type="button"
                      key={feat}
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-1.5 font-mono text-[11px] border transition-colors flex items-center gap-1.5 cursor-pointer ${
                        isChecked
                          ? 'bg-[#5a67d8]/20 border-[#5a67d8] text-white'
                          : 'bg-[#18181f] border-[#28282e] text-[#908f9f]'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 text-[#bdc2ff]" />}
                      <span>{feat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Contact Inputs */}
            <div className="space-y-3 pt-2 border-t border-[#28282e]">
              <label className="font-mono text-xs uppercase tracking-wider text-[#bdc2ff] font-semibold block">
                5. Contact Details
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#18181f] border border-[#28282e] px-3.5 py-2.5 font-mono text-xs text-white placeholder-[#60606e] focus:outline-none focus:border-[#5a67d8]"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email (e.g. alex@company.com) *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#18181f] border border-[#28282e] px-3.5 py-2.5 font-mono text-xs text-white placeholder-[#60606e] focus:outline-none focus:border-[#5a67d8]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Company / Project Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-[#18181f] border border-[#28282e] px-3.5 py-2.5 font-mono text-xs text-white placeholder-[#60606e] focus:outline-none focus:border-[#5a67d8]"
                />
                <input
                  type="text"
                  placeholder="Your Role (CTO, Founder, VP Eng)"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#18181f] border border-[#28282e] px-3.5 py-2.5 font-mono text-xs text-white placeholder-[#60606e] focus:outline-none focus:border-[#5a67d8]"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Brief project details, current stack, or bottlenecks..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full bg-[#18181f] border border-[#28282e] px-3.5 py-2.5 font-mono text-xs text-white placeholder-[#60606e] focus:outline-none focus:border-[#5a67d8]"
              />
            </div>

            {/* Submission CTA */}
            <div className="pt-4 border-t border-[#28282e] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[#908f9f]">
                Guaranteed NDA on all submissions.
              </span>
              <button
                type="submit"
                className="btn-primary font-mono text-xs font-semibold px-8 py-3.5 uppercase tracking-wider flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer shadow-[0_0_20px_rgba(90,103,216,0.35)]"
              >
                <span>Generate Project Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
