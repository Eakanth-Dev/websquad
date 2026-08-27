import { useState, useEffect } from 'react';
import { Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { TechStackSection } from './components/TechStackSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [quoteContext, setQuoteContext] = useState<string>('');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Intersection observer to track active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero-section', 'work', 'stack', 'services', 'process', 'cta-section'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId === 'hero-section' ? 'hero' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenQuote = (context: string = '') => {
    setQuoteContext(context);
    setQuoteModalOpen(true);
  };

  const handleExploreWork = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      const yOffset = -80;
      const y = workEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#e3e1eb] flex flex-col font-['JetBrains_Mono'] relative">
      {/* Fixed Navigation Bar */}
      <Navbar
        onOpenQuote={() => handleOpenQuote('Direct navigation booking')}
        activeSection={activeSection}
      />

      {/* Main Page Layout */}
      <main className="flex-grow pt-20">
        {/* 1. Hero Section */}
        <Hero
          onOpenQuote={() => handleOpenQuote('Hero CTA')}
          onExploreWork={handleExploreWork}
        />

        {/* 2. Case Studies (Our Work Bento Grid) */}
        <WorkSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* 3. Tech Stack Section */}
        <TechStackSection />

        {/* 4. Capabilities & Services Section */}
        <ServicesSection onOpenQuote={() => handleOpenQuote('Services Section')} />

        {/* 5. Precision Engineering Protocol */}
        <ProcessSection />

        {/* 6. Call to Action */}
        <CTASection onOpenQuote={() => handleOpenQuote('Footer CTA Section')} />
      </main>

      {/* 7. Shared Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenQuote={() => handleOpenQuote('Footer inquiry link')}
      />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={(title) => handleOpenQuote(`Inquiring based on case study: ${title}`)}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => {
          setQuoteModalOpen(false);
          setQuoteContext('');
        }}
        initialProjectContext={quoteContext}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
