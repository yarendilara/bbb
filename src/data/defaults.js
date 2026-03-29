const defaultData = {
  settings: {
    siteName: 'NEXUS',
    adminPin: '1234',
    tagline: 'We craft digital experiences that transcend boundaries.',
  },
  hero: {
    badge: 'Award-Winning Creative Agency',
    headline: 'We Build\nDigital Futures',
    subheadline:
      'NEXUS is a premium creative agency specializing in brand identities, digital products, and immersive web experiences that leave a lasting impression.',
    cta1: 'View Our Work',
    cta2: 'Get in Touch',
  },
  services: [
    {
      id: '1',
      icon: 'Layers',
      title: 'Brand Identity',
      description:
        'We craft distinctive brand identities that resonate, inspire, and endure across every touchpoint.',
      color: '#6366f1',
    },
    {
      id: '2',
      icon: 'Monitor',
      title: 'Web Development',
      description:
        'Pixel-perfect, performant websites and applications built with the latest technologies.',
      color: '#a855f7',
    },
    {
      id: '3',
      icon: 'Smartphone',
      title: 'Mobile Design',
      description:
        'Intuitive mobile experiences designed to delight users and drive engagement.',
      color: '#22d3ee',
    },
    {
      id: '4',
      icon: 'Zap',
      title: 'Motion & 3D',
      description:
        'Captivating animations and 3D experiences that bring your vision to life.',
      color: '#f59e0b',
    },
    {
      id: '5',
      icon: 'BarChart2',
      title: 'Growth Strategy',
      description:
        'Data-driven strategies that amplify your reach and accelerate business growth.',
      color: '#ec4899',
    },
    {
      id: '6',
      icon: 'Globe',
      title: 'SEO & Performance',
      description:
        'Technical excellence that ensures your digital presence is found, fast, and flawless.',
      color: '#10b981',
    },
  ],
  stats: [
    { id: '1', value: 240, suffix: '+', label: 'Projects Delivered' },
    { id: '2', value: 98, suffix: '%', label: 'Client Satisfaction' },
    { id: '3', value: 12, suffix: 'x', label: 'Avg. ROI Delivered' },
    { id: '4', value: 8, suffix: ' yrs', label: 'Industry Experience' },
  ],
  work: [
    {
      id: '1',
      title: 'Lumière Parfums',
      category: 'Brand Identity',
      description: 'A luxury fragrance brand reimagined with elegance and restraint.',
      gradient: ['#6366f1', '#a855f7'],
      featured: true,
    },
    {
      id: '2',
      title: 'Orion Finance',
      category: 'Web Development',
      description: 'A next-gen fintech platform built for speed and clarity.',
      gradient: ['#0891b2', '#6366f1'],
      featured: false,
    },
    {
      id: '3',
      title: 'Aether Studio',
      category: 'Motion & 3D',
      description: 'An immersive digital art experience with WebGL.',
      gradient: ['#a855f7', '#ec4899'],
      featured: false,
    },
    {
      id: '4',
      title: 'Nova Health App',
      category: 'Mobile Design',
      description: 'Health tracking redefined with a human-centered approach.',
      gradient: ['#10b981', '#22d3ee'],
      featured: false,
    },
    {
      id: '5',
      title: 'Solara Energy',
      category: 'Brand Identity',
      description: 'Clean energy brand with a bold, optimistic visual language.',
      gradient: ['#f59e0b', '#ec4899'],
      featured: false,
    },
    {
      id: '6',
      title: 'Prism Commerce',
      category: 'Web Development',
      description: 'A high-conversion e-commerce platform with beautiful UX.',
      gradient: ['#22d3ee', '#6366f1'],
      featured: true,
    },
  ],
  testimonials: [
    {
      id: '1',
      quote:
        'NEXUS completely transformed our brand. The attention to detail and creative vision they brought was beyond anything we imagined. Our conversion rate tripled within 3 months.',
      author: 'Sarah Chen',
      title: 'CEO',
      company: 'Lumière Parfums',
      rating: 5,
    },
    {
      id: '2',
      quote:
        'Working with NEXUS felt like having the future on our side. They delivered a fintech platform that our users love and our investors rave about. Exceptional team.',
      author: 'Marcus Webb',
      title: 'CTO',
      company: 'Orion Finance',
      rating: 5,
    },
    {
      id: '3',
      quote:
        'The motion design work they produced for Aether was nothing short of breathtaking. They pushed creative boundaries while staying laser-focused on our goals.',
      author: 'Amara Osei',
      title: 'Creative Director',
      company: 'Aether Studio',
      rating: 5,
    },
    {
      id: '4',
      quote:
        'From strategy to launch in 8 weeks. NEXUS delivered an app that felt premium from day one. Our users consistently rate the UX as the app\'s standout feature.',
      author: 'James Holloway',
      title: 'Product Lead',
      company: 'Nova Health',
      rating: 5,
    },
  ],
  team: [
    {
      id: '1',
      name: 'Kai Nakamura',
      role: 'Founder & Creative Director',
      bio: '15 years crafting award-winning identities for Fortune 500 brands.',
      gradient: ['#6366f1', '#a855f7'],
      twitter: '#',
      linkedin: '#',
    },
    {
      id: '2',
      name: 'Zara Okonkwo',
      role: 'Lead Developer',
      bio: 'Full-stack engineer with a deep passion for performance and animation.',
      gradient: ['#a855f7', '#22d3ee'],
      twitter: '#',
      linkedin: '#',
    },
    {
      id: '3',
      name: 'Eli Vasquez',
      role: 'Motion Designer',
      bio: 'WebGL and 3D specialist with a background in VFX and interactive art.',
      gradient: ['#22d3ee', '#10b981'],
      twitter: '#',
      linkedin: '#',
    },
    {
      id: '4',
      name: 'Luna Park',
      role: 'Strategy Director',
      bio: 'Data-driven growth strategist who turns insights into compelling action.',
      gradient: ['#f59e0b', '#ec4899'],
      twitter: '#',
      linkedin: '#',
    },
  ],
  contact: {
    heading: 'Ready to Build Something Extraordinary?',
    subheading:
      "Let's talk about your next project. We love ambitious ideas and complex challenges.",
    email: 'hello@nexus.studio',
    phone: '+1 (555) 000-0000',
    address: 'New York, NY 10001',
  },
};

export default defaultData;
