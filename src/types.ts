export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'saas' | 'fintech' | 'ecommerce' | 'infrastructure' | 'ai';
  tags: string[];
  image: string;
  imageAlt: string;
  client: string;
  year: string;
  metrics: {
    label: string;
    value: string;
  }[];
  overview: string;
  architecture: string[];
  techStack: string[];
  outcome: string;
  liveUrl?: string;
  featuredSize: 'large' | 'small';
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  techDeliverables: string[];
  idealFor: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  iconType: 'react' | 'terminal' | 'css' | 'figma' | 'node' | 'database' | 'cloud' | 'speed';
  symbolText?: string;
  description: string;
  role: string;
  advantages: string[];
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  company: string;
  projectType: 'saas' | 'ecommerce' | 'infrastructure' | 'redesign' | 'audit';
  budgetTier: 'tier1' | 'tier2' | 'tier3' | 'custom';
  targetTimeline: 'rapid' | 'standard' | 'enterprise';
  details: string;
  features: string[];
}
