import { TechStackItem } from '../types';

export const TECH_STACK: TechStackItem[] = [
  {
    id: 'react',
    name: 'REACT',
    iconType: 'react',
    symbolText: '</>',
    role: 'Core UI & Component Architecture',
    description: 'React 19 with concurrent rendering, server components, and granular reactive primitives for peak user-perceived performance.',
    advantages: [
      'Declarative state synchronization',
      'Extensive ecosystem and battle-tested stability',
      'Granular code-splitting and dynamic hydration',
      'Zero unnecessary re-renders with optimal memoization',
    ],
  },
  {
    id: 'nextjs',
    name: 'NEXT.JS',
    iconType: 'terminal',
    role: 'Full-Stack Edge & SSR Framework',
    description: 'Universal rendering engine delivering sub-second First Contentful Paint, edge caching, and seamless hybrid static/dynamic generation.',
    advantages: [
      'Edge Middleware routing and geographic acceleration',
      'Built-in image optimization and font pipeline',
      'App router with React Server Components',
      'Instant serverless API integration',
    ],
  },
  {
    id: 'tailwind',
    name: 'TAILWIND CSS',
    iconType: 'css',
    role: 'Design System & Utility Layer',
    description: 'Atomic, zero-runtime CSS with modern design tokens, responsive breakpoints, and strict mathematical spacing scales.',
    advantages: [
      'Zero CSS runtime overhead and tiny production footprint',
      'Strict design token enforcement across entire team',
      'Effortless dark mode and high-contrast accessibility',
      'Seamless animation and typography pairing',
    ],
  },
  {
    id: 'figma',
    name: 'FIGMA',
    iconType: 'figma',
    role: 'System Design & Prototype Engineering',
    description: 'Pixel-perfect vector architecture, auto-layout hierarchies, and design token synchronization directly mapped to code.',
    advantages: [
      '1:1 component mapping between design and TypeScript code',
      'Comprehensive design token variables and modes',
      'Interactive prototyping and user journey validation',
      'Design review and real-time collaboration workflow',
    ],
  },
];
