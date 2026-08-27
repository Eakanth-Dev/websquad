import { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'architecture-systems',
    number: '01',
    title: 'High-Performance Web Architecture',
    shortDesc: 'Zero-compromise full-stack web applications engineered for scalability, speed, and clean code.',
    fullDesc: 'We architect enterprise web platforms from scratch or refactor legacy monolithic debt. We leverage cutting-edge frontend runtime topologies, edge rendering, and event-driven backends to deliver sub-100ms response times.',
    features: [
      'Edge SSR & Next.js / React micro-frontend architecture',
      'High-throughput WebSocket & real-time synchronization',
      'Database optimization, caching hierarchies, and connection pooling',
      'Strict type safety, end-to-end automated testing, and CI/CD pipelines',
    ],
    techDeliverables: [
      'Production-ready codebase repository',
      'Detailed system architecture diagram & API documentation',
      'Full CI/CD pipeline automation with deployment preview environments',
      'Automated performance and security regression test suite',
    ],
    idealFor: 'CTOs scaling past Series A/B needing bulletproof stability and top-tier code craftsmanship.',
  },
  {
    id: 'bespoke-ui-ux',
    number: '02',
    title: 'Avant-Garde UI/UX & Design Systems',
    shortDesc: 'Distinctive, brutalist & luxury digital interfaces that command attention and elevate brands.',
    fullDesc: 'We reject boring cookie-cutter templates. Our design team blends brutalist precision, mathematical typographic harmony, and fluid micro-animations into memorable experiences that drive conversion and customer delight.',
    features: [
      'Custom bespoke typography and layout pairing',
      'Hardware-accelerated Motion layout choreography',
      'Multi-brand Tailwind design token libraries',
      'WCAG AA accessible dark and high-contrast modes',
    ],
    techDeliverables: [
      'Complete Figma design library & interactive prototypes',
      'Coded reusable React component token system',
      'Design tokens in CSS variables / JSON',
      'Storybook / interactive component documentation',
    ],
    idealFor: 'Founders who want their product to look like a category-defining market leader.',
  },
  {
    id: 'performance-audit',
    number: '03',
    title: 'Extreme Performance Audits & Edge Tuning',
    shortDesc: 'Deep profiling to eliminate render bottlenecks, drop bundle sizes, and achieve 100/100 Core Web Vitals.',
    fullDesc: 'Every millisecond of latency costs real revenue. We profile rendering lifecycles, memory leaks, payload sizes, and network waterfalls to accelerate your application to the absolute physical limits of modern browsers.',
    features: [
      'Flamegraph runtime profiling and memory leak remediation',
      'Bundle size reduction and intelligent code-splitting',
      'Edge caching, CDN routing, and asset hydration optimization',
      'Sub-millisecond WebWorker data processing pipelines',
    ],
    techDeliverables: [
      'Comprehensive before/after Lighthouse and Core Web Vitals audit',
      'Actionable pull requests implementing performance fixes',
      'Real User Monitoring (RUM) telemetry dashboard setup',
      'Team engineering performance guidelines handbook',
    ],
    idealFor: 'Teams facing performance slowdowns, high bounce rates, or complex data visualization bottlenecks.',
  },
];
