import { Project } from '../types';

export const LOGO_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG1KTILH8_R-FO2Rgzv2UDOuuLryZLpPNk9oWykYPOKxwCQzh9p_ybpYityxWbBE4p8r5IDYGG_lJiOdEZ6vB0Ju2aQsaVMWY-rApR56LkNysbMWxGh6chZaH1Y6K7vFSsdM1SIphozo_gfL16FVCyIDU0oerlWXEc8sfZyUlLpARO-37FyTetadQdm06eMR4SpNRuRL0sFWmMYubZ8MwdHc2dJzp17ac9oSxF_y3zle2tfzPrRQPMPA';

export const PROJECTS: Project[] = [
  {
    id: 'nova-core',
    title: 'Nova Core Platform',
    subtitle: 'Ultra-low latency institutional trading interface & portfolio engine',
    category: 'saas',
    tags: ['SAAS', 'FINTECH'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsUtymC1rBsz2eaO3bXpJrW9bLcrUVpTsSCGzF4nQ4b8Xr_4yHUQOdi-7uHLzY8HtJyFRUjSwhIxr0MHERikC9WzPLXSwxl4d-Z72M21WFHQX46pv3xh6tj1y8f3k3zeMuCSroH1IewpbilszqIDEIiHnOFI7LgNyqKR9SXU5oNLafzA7996Rf4vHMuW8xrlARVzSiS-HVDtXEMeVIlum_oVvF0FzymMQQHYzJHUCbcMaQN6feo6k_vw',
    imageAlt: 'SaaS dashboard with real-time financial metrics and analytics',
    client: 'Nova Capital Global',
    year: '2024',
    featuredSize: 'large',
    metrics: [
      { label: 'Latency Reduction', value: '-68%' },
      { label: 'Render P99', value: '< 16ms' },
      { label: 'Daily Trading Volume', value: '$420M+' },
      { label: 'Data Points/Sec', value: '1.2M' },
    ],
    overview:
      'Nova Core Platform is an institutional-grade trading and wealth analytics suite built for high-throughput market making. By implementing custom WebGL charting layers and zero-copy WebWorker state synchronization, we unlocked instantaneous rendering of multi-gigabyte financial streams without browser frame drops.',
    architecture: [
      'Zero-allocation WebWorker serialization for streaming order book ticks',
      'High-performance Canvas and WebGL-accelerated interactive charting',
      'Optimistic mutations with guaranteed rollback telemetry on edge servers',
      'Strict TypeScript and immutable state trees for mission-critical precision',
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'WebAssembly', 'WebGL'],
    outcome:
      'Cut end-user latency from 240ms to 76ms globally, securing Nova Capital a 340% increase in daily enterprise platform adoption.',
  },
  {
    id: 'aura-protocol',
    title: 'Aura Protocol',
    subtitle: 'Brutalist e-commerce mobile experience for luxury digital goods',
    category: 'ecommerce',
    tags: ['E-COMMERCE'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPm7_Kf9zxJ6AWH6gIC54ptDUSqQ-V_UL4G0m3FeyewthIeZAaQ28uDfzAGy8EhH1igHJSHhV4OpU8YzN75Fvm_cU7ffOTMtOP86nRot0Hi65nt5VyMGVJkyTKEkKeTNJa93y94ErNyHzcDMGtMKyhhiR9h0CP_igN6KAkYWCzXSwoM7hXEbpK3GTdVmLjxqPJoD3Jm4RnDk6neC7ul4I7H_GqwktpYLTDoX9itcdb4cDmHUHBVkxOyw',
    imageAlt: 'Sleek mobile brutalist application interface',
    client: 'Aura Labs Berlin',
    year: '2024',
    featuredSize: 'small',
    metrics: [
      { label: 'Checkout Conversion', value: '+42.5%' },
      { label: 'Lighthouse Score', value: '100/100' },
      { label: 'First Contentful Paint', value: '0.4s' },
    ],
    overview:
      'A bespoke progressive web application combining experimental brutalist typography with lightning-fast frictionless checkout. Engineered for instant loading on cellular networks with edge asset hydration.',
    architecture: [
      'Edge SSR with distributed global caching across 280+ POP nodes',
      'Micro-interactions tuned with hardware-accelerated motion choreography',
      'Offline-capable cart synchronization with conflict resolution',
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Motion', 'Stripe API'],
    outcome:
      'Boosted mobile checkout completion rate by 42.5% and earned multiple international web design honors.',
  },
  {
    id: 'nexus-sync',
    title: 'Nexus Sync',
    subtitle: 'Distributed real-time cluster telemetry & mesh controller',
    category: 'infrastructure',
    tags: ['INFRASTRUCTURE'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIlhSpAMOMMOtPsnmHdbSNs3Bp7W8fd-5hCer3uhJFEX0btk1fALDlG7NpJpir5wJYoPurr3s5Gw9X0demM06nTfifUdf86pfcLOtlcwRSH5ZiceAcTMVcOziGVJeG7RfxYODhFB5ogzbz2ExtY1vL5Nvb2I1SEoR6bJxF661lOcwJk9akXL38ZOpGuke5OElvPYPVP7Owhb-D6WIcZ2WztUiv5GlgggKBHCATkPYHWkO-AUwlpXy8dQ',
    imageAlt: 'Abstract visualization of cloud infrastructure and high-speed network nodes',
    client: 'Nexus Cloud Systems',
    year: '2024',
    featuredSize: 'small',
    metrics: [
      { label: 'Nodes Monitored', value: '50,000+' },
      { label: 'Event Throughput', value: '2.4M msg/s' },
      { label: 'Incident Time-to-Detect', value: '< 2.1s' },
    ],
    overview:
      'Real-time visualization and control plane for distributed Kubernetes clusters and edge gateway proxies. Handles millions of concurrent metric streams with sub-second aggregate alerting.',
    architecture: [
      'Server-Sent Events and binary WebSockets with Protobuf encoding',
      'Virtualized 3D node topology graph using custom canvas rendering',
      'Automated failover dispatching and dynamic anomaly thresholding',
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Protobuf', 'D3.js', 'Docker'],
    outcome:
      'Reduced median incident detection time from 4.5 minutes to 2.1 seconds for Fortune 500 DevOps teams.',
  },
];
