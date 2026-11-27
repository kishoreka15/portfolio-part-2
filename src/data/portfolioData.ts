/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Kishore',
  pageTitle: 'Kishore – Analyst',
  role: 'Aspiring Data Analyst · Machine Learning Engineer',
  email: 'mkishore182005@gmail.com',
  phone: '',
  whatsappMessage: 'Hi Kishore, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'DATA ANALYTICS • MACHINE LEARNING • PYTHON',
  headline: 'KISHORE.M',
  roles: ['DATA ANALYST', 'ML ENGINEER'] as [string, string],
  tagline: 'Turning data into insights and building practical, real-world intelligent solutions.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg',
  imageAlt: 'Portrait of Kishore M',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'FROM DATA TO INSIGHTS. FROM INSIGHTS TO IMPACT.',
  redWords: ['DATA', 'INSIGHTS'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Data Analytics · Machine Learning · Python',
  portrait: '/media/profile.webp',
  portraitAlt: 'Portrait of Kishore M',
  portraitCaption: 'Aspiring Data Analyst',
  paragraphs: [
    "I'm a final-year B.E. Computer Science and Engineering student at Sir Isaac Newton College of Engineering and Technology, Nagapattinam.",
    'I am passionate about Python, SQL and machine learning, and I enjoy building predictive, analytical and interactive projects that solve real-world problems.',
  ],
  technologies: ['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'Machine Learning'],
  focus: ['Data Analysis', 'Machine Learning', 'Interactive Applications'],
};

/* ───────────── 5. SOCIAL LINKS ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/kishoreka15?tab=repositories' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/kishore-m-aa4aa9353' },
  { id: 'video', label: 'Video Editing', href: 'https://67b6ed7a8b150.site123.me/' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Python', category: 'Pandas · NumPy · Matplotlib', level: 'Advanced' },
  { name: 'SQL', category: 'Data Querying · Analysis', level: 'Advanced' },
  { name: 'Power BI', category: 'Dashboards · Data Visualization', level: 'Advanced' },
  { name: 'Machine Learning', category: 'Predictive Modeling', level: 'Proficient' },
  { name: 'Data Analysis', category: 'Cleaning · Reporting · Insights', level: 'Advanced' },
  { name: 'Microsoft Office', category: 'Excel · Word · PowerPoint', level: 'Proficient' },
];

export const TECH_STACK: string[] = ['Python', 'Pandas', 'Power BI', 'Tableau', 'Excel', 'MySQL'];

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'sincet-vr-lab',
    kind: 'software',
    title: 'SINCET VR LAB',
    subtitle: 'Immersive VR/AR learning platform',
    category: 'VR · AI · Education',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 7.22.07 PM.png',
    description: 'An immersive VR/AR learning platform with AI-powered lab assistance, supporting interactive multi-department laboratory content.',
    tags: ['HTML', 'VR', 'AR', 'AI'],
    liveUrl: 'https://kishoreka15.github.io/SINCET-VR-LAB/',
    repoUrl: 'https://github.com/kishoreka15/SINCET-VR-LAB',
  },
  {
    id: 'house-price-prediction',
    kind: 'software',
    title: 'House Price Prediction',
    subtitle: 'Real-estate price prediction model',
    category: 'Machine Learning',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 8.00.34 PM.png',
    description: 'A predictive modeling project that uses property features to estimate housing prices.',
    tags: ['Python', 'Jupyter Notebook', 'Regression'],
    repoUrl: 'https://github.com/kishoreka15/house-price-prediction',
  },
  {
    id: 'future-price-prediction',
    kind: 'software',
    title: 'Future Price Prediction',
    subtitle: 'Trend forecasting with linear regression',
    category: 'Data Science',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 7.58.57 PM.png',
    description: 'A linear regression project that analyzes historical data and estimates future price trends.',
    tags: ['Python', 'Linear Regression', 'Forecasting'],
    repoUrl: 'https://github.com/kishoreka15/Future-Price-Prediction-Using-Linear-Regression',
  },
  {
    id: 'smart-farming-dashboard',
    kind: 'software',
    title: 'Smart Farming Crop Yield',
    subtitle: 'Interactive crop yield dashboard',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/SMART FARMING CROP YIELD DASHBOARD .png',
    description: 'A dashboard project focused on smart farming insights and crop yield analysis.',
    tags: ['Python', 'Dashboard', 'Data Analysis'],
    repoUrl: 'https://github.com/kishoreka15/SMART-FARMING-CROP-YIELD-DASHBOARD',
  },
  {
    id: '10th/12th-student-career-recommendation-system',
    kind: 'software',
    title: '10th/12th Student Career Recommendation System',
    subtitle: 'AI-powered career guidance for students',
    category: 'Machine Learning, AI, Education',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 7.57.20 PM.png',
    description: 'Designed and developed an immersive VR/AR learning platform with AI-powered virtual lab assistance to support engineering education, including real-time collaborative features and multi-department content.',
    tags: ['HTML','AI'],
    repoUrl: 'https://github.com/kishoreka15/students_guide',
  },
  {
    id: 'REAL-TIME TRANSCRIPTION',
    kind: 'software',
    title: 'Real-Time Transcription',
    subtitle: 'AI-powered speech-to-text conversion',
    category: 'Machine Learning, AI',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 8.05.27 PM.png',
    description: 'Developed a real-time transcription system that converts spoken language into written text using advanced AI algorithms, enhancing accessibility and communication.',
    tags: ['HTML','Python','AI'],
    repoUrl: 'https://github.com/kishoreka15/realtime-transcription-in-live-stream',
  },
  {
    id: 'YOUTUBE-DATA-ANALYSIS-DASHBOARD-USING-POWER-BI',
    kind: 'software',
    title: 'YouTube Data Analysis Dashboard',
    subtitle: 'Interactive analytics with Power BI',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/YOUTUBE DATA ANALYSIS DASHBOARD USING POWER BI.png',
    description: 'The YouTube Data Analysis Dashboard is a Power BI project designed to analyze and visualize YouTube channel performance data.',
    tags: ['HTML','Python','AI'],
    repoUrl: 'https://github.com/kishoreka15/YOUTUBE-DATA-ANALYSIS-DASHBOARD-USING-POWER-BI',
  },
  {
    id: 'Smart-Budget-Allocation-in-Real-Time-Bidding',
    kind: 'software',
    title: 'Smart Budget Allocation in Real-Time Bidding',
    subtitle: 'Optimized budget management for real-time advertising',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/Screenshot 2025-11-05 at 8.01.25 PM.png',
    description: 'Phase 1 - Heuristic-Based Static Allocation: Equal budget distribution across all time slots,Phase 2 - PPO-Based Adaptive Allocation: Intelligent budget allocation using reinforcement learning principles',
    tags: ['HTML','Python','AI'],
    repoUrl: 'https://github.com/kishoreka15/Smart-Budget-Allocation-in-Real-Time-Bidding',
  },
  {
    id: 'HR-DATA-DASHBOARD-USING-EXCEL',
    kind: 'software',
    title: 'HR Data Dashboard using Excel',
    subtitle: 'Interactive analytics for human resources',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/dashboard.png',
    description: 'The HR Data Analysis Dashboard is an Excel-based project developed to analyze and visualize employee data effectively.',
    tags: ['HTML','Python','AI'],
    repoUrl: 'https://github.com/kishoreka15/HR-DATA-DASHBOARD-USING-EXCEL.',
  }
  ,
  {
    id: 'Sales Data Analysis Using Interactive Dashboard',
    kind: 'software',
    title: 'Sales Data Analysis Using Interactive Dashboard',
    subtitle: 'Interactive analytics for sales performance',
    category: 'Data Analytics',
    poster: '/assets/thumbnails/SALES DATA ANALYSIS USING INTERACTIVE DASHBOARD.png',
    description: 'The Sales Data Analysis Dashboard is an Excel-based project developed to analyze and visualize sales data effectively.',
    tags: ['HTML','Python','AI'],
    repoUrl: 'https://github.com/kishoreka15/Sales-Data-Analysis-Using-Interactive-Dashboard',
  }
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Data Analysis', priceLabel: 'Service', price: 'Custom Scope', featured: true },
  { id: 'service-2', title: 'Dashboard Development', priceLabel: 'Service', price: 'Power BI / Excel', featured: true },
  { id: 'service-3', title: 'Machine Learning Models', priceLabel: 'Service', price: 'Python', featured: false },
  { id: 'service-4', title: 'Web Application Support', priceLabel: 'Service', price: 'Frontend', featured: false },
  { id: 'service-5', title: 'Video Editing', priceLabel: 'Service', price: 'Creative Content', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 15, suffix: '+', label: 'GitHub Repositories' },
  { id: 'stat-2', value: 6, suffix: '+', label: 'Core Technologies' },
  { id: 'stat-3', value: 3, suffix: '+', label: 'Data & ML Domains' },
] as const;

export const WHATSAPP_URL = SITE.phone
  ? `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`
  : `mailto:${SITE.email}?subject=${encodeURIComponent('Portfolio Inquiry')}`;
