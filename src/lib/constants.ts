// Central content + config constants for the Computerized.ai site.

export const SITE = {
  name: "Computerized.ai",
  tagline: "AI Software Agency",
  description:
    "Computerized.ai builds premium AI software — development, automation, and intelligent agents that transform businesses.",
  url: "https://computerized.ai",
  email: "hello@computerized.ai",
};

export type NavItem = { label: string; id: string };

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "Clients", id: "clients" },
  { label: "Services", id: "services" },
  { label: "Products", id: "products" },
  // { label: "Founders", id: "founders" },
  { label: "About", id: "about" },
  { label: "Reviews", id: "reviews" },
  { label: "Contact", id: "contact" },
];

export const HERO_SLIDES = [
  {
    eyebrow: "AI Development",
    title: "Transform Your Business with AI",
    description:
      "Custom AI software engineered to unlock growth, efficiency, and entirely new possibilities.",
    cta: "Start Building",
  },
  {
    eyebrow: "Automation",
    title: "Automate Workflows. Save Hundreds of Hours.",
    description:
      "Replace repetitive operations with intelligent automation that works around the clock.",
    cta: "Automate Now",
  },
  {
    eyebrow: "AI Agents",
    title: "Deploy Intelligent AI Agents",
    description:
      "Autonomous agents that reason, act, and integrate seamlessly into your stack.",
    cta: "Meet the Agents",
  },
  {
    eyebrow: "Digital Transformation",
    title: "Build Future-Ready Businesses",
    description:
      "End-to-end digital transformation powered by cutting-edge artificial intelligence.",
    cta: "Get Started",
  },
] as const;

export const STATS = [
  { value: 35, suffix: "+", label: "Companies Worked With" },
  { value: 300, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "AI Solutions Built" },
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 4, suffix: "+", label: "Countinents Served" },
] as const;

export type Client = { id: number; name: string; logo: string };

// Real partner / company logos (assets in /public/logos)
export const CLIENTS: Client[] = [
  { name: "Vodafone Ziggo", logo: "/logos/vodafone-ziggo.png" },
  { name: "BNP Paribas", logo: "/logos/bnp.png" },
  { name: "Hermes", logo: "/logos/hermes.jpg" },
  { name: "Pandora Media", logo: "/logos/pandora.jpg" },
  { name: "The Boeing Company", logo: "/logos/boeing.png" },
  { name: "Lockheed Martin", logo: "/logos/lockheed-martin.jpg" },
  { name: "RIB Software", logo: "/logos/rib.png" },
  { name: "SFR", logo: "/logos/sfr-1.svg" },
  { name: "QuickBase", logo: "/logos/quickbase.png" },
  { name: "OCLC", logo: "/logos/oclc.svg" },
  { name: "Arlo Technologies", logo: "/logos/arlo.png" },
  { name: "Cleveland Clinic", logo: "/logos/cleveland-clinic.png" },
  { name: "Thungela Operations", logo: "/logos/thungela.png" },
  { name: "PricewaterhouseCoopers", logo: "/logos/pwc.png" },
  { name: "MSFT Xbox", logo: "/logos/xbox.svg" },
  { name: "Novartis", logo: "/logos/novartis.jpg" },
  { name: "Cresset Capital", logo: "/logos/cresset.png" },
  { name: "Libro Credit Union", logo: "/logos/libro.png" },
  { name: "Optum", logo: "/logos/optum.png" },
  { name: "VeriSign", logo: "/logos/verisign.jpg" },
  { name: "3 Rivers Federal Credit Union", logo: "/logos/3-rivers.jpg" },
  { name: "DPS Holdings", logo: "/logos/dps-holdings.jpg" },
  { name: "Alcoa Corporation", logo: "/logos/alcoa.jpg" },
  { name: "Genband", logo: "/logos/genband.png" },
  { name: "Quest Diagnostics", logo: "/logos/quest.jpg" },
  { name: "Sirius XM", logo: "/logos/siriusxm.jpeg" },
  { name: "Ironclad", logo: "/logos/ironclad.png" },
  { name: "SSEN", logo: "/logos/ssen.png" },
  { name: "Carnival plc", logo: "/logos/carnival.png" },
  { name: "Dynatrace", logo: "/logos/dynatrace.png" },
  { name: "Prestige Brands", logo: "/logos/prestige.png" },
  { name: "Viessmann", logo: "/logos/viessmann.png" },
  { name: "FICO", logo: "/logos/fico.png" },
  { name: "Pure Storage", logo: "/logos/pure.png" },
  { name: "Viking River Cruises", logo: "/logos/viking-river-cruises.png" },
].map((c, i) => ({ id: i + 1, ...c }));

export const SERVICES = [
  {
    num: "01",
    title: "Process Automation",
    description:
      "Automate repetitive tasks to save time and scale operations.",
    features: [
      "End-to-end automation",
      "Custom AI workflows",
      "Task orchestration",
      "Error reduction",
    ],
  },
  {
    num: "02",
    title: "Smart Chat Assistants",
    description:
      "24/7 chatbots that guide, support, and convert users.",
    features: [
      "Conversational design",
      "Live chat fallback",
      "Multi-language support",
      "User analytics",
    ],
  },
  {
    num: "03",
    title: "Enterprise AI Consulting",
    description:
      "Plan, adopt, and scale AI with expert guidance and strategy.",
    features: [
      "AI roadmap creation",
      "Tech stack guidance",
      "Use case discovery",
      "ROI forecasting",
    ],
  },
  // {
  //   num: "04",
  //   title: "Predictive Insights",
  //   description:
  //     "Forecast trends and make smarter decisions with your data.",
  //   features: [
  //     "Data forecasting models",
  //     "Behavioral insights",
  //     "Churn & risk analysis",
  //     "Automated reporting",
  //   ],
  // },
  // {
  //   num: "05",
  //   title: "Vision AI",
  //   description:
  //     "Detect, classify, and process images and video at scale.",
  //   features: [
  //     "Object & face detection",
  //     "Image tagging",
  //     "Live video analysis",
  //     "Edge/cloud deployment",
  //   ],
  // },
  // {
  //   num: "06",
  //   title: "Language Intelligence",
  //   description:
  //     "Understand and generate human language with precision.",
  //   features: [
  //     "Text summarization",
  //     "Sentiment detection",
  //     "Smart translation",
  //     "Content extraction",
  //   ],
  // },
] as const;

export const PRODUCTS = [
  {
    id: "fitlab",
    name: "FitLab",
    tagline: "AI-Powered Fitness",
    description:
      "An all-in-one platform that automates memberships, scheduling, and member engagement with intelligent insights.",
    features: [
      "Smart membership & billing automation",
      "AI workout and nutrition recommendations",
      "Real-time attendance & class booking",
      "Predictive churn & retention analytics",
      "Trainer and equipment scheduling",
    ],
    url: "https://fitlab.computerized.ai/",
    // 3D dumbbell scene rendered as the visual
    visual: "iframe",
    iframeUrl: "https://fitlab.computerized.ai/",
  },
  {
    id: "therapistreet",
    name: "Therapistreet",
    tagline: "Workspace for Therapists",
    description:
      "A secure, all-in-one workspace that gives therapists full control of their practice, branding, and growth — with no vendor lock-in.",
    features: [
      "Secure all-in-one workspace",
      "Full branding control",
      "Practice growth tools",
      "Community support",
      "No vendor lock-in",
    ],
    url: "https://www.therapistreet.com/",
    // Live site preview rendered in a browser frame
    visual: "iframe",
    iframeUrl: "https://www.therapistreet.com/",
  },
] as const;

// export const FOUNDERS = {
//   name: "Muhammad Talha",
//   title: "Founder & CEO, Computerized.ai",
//   vision:
//     "We believe artificial intelligence should be accessible, practical, and transformative for every business. Our mission is to turn ambitious ideas into production-grade AI that delivers measurable impact.",
//   bio: "A software engineer and AI builder with a passion for crafting elegant, intelligent systems that solve real problems at scale.",
// };

// export const ABOUT_BLOCKS = [
//   {
//     kicker: "Our Story",
//     title: "Built by engineers, driven by curiosity",
//     body: "Founded to close the gap between cutting-edge AI research and real business value, Computerized.ai has grown into a trusted partner for companies worldwide.",
//   },
//   {
//     kicker: "Our Mission",
//     title: "Make advanced AI practical for everyone",
//     body: "We translate the frontier of machine intelligence into reliable software that teams can actually use, ship, and scale with confidence.",
//   },
//   {
//     kicker: "Our Vision",
//     title: "A future where every business runs smarter",
//     body: "We imagine a world where intelligent automation frees people to focus on creativity, strategy, and the work that truly matters.",
//   },
//   {
//     kicker: "Our Expertise",
//     title: "Deep technical craft across the AI stack",
//     body: "From LLMs and agents to computer vision and MLOps, our team brings hard-won expertise to every layer of modern AI systems.",
//   },
//   {
//     kicker: "Our Growth",
//     title: "Scaling impact across the globe",
//     body: "300+ projects delivered across 20+ countries — and we are just getting started on the next chapter of intelligent software.",
//   },
// ] as const;

// Real client testimonials (logos/photos in /public/clients)
export const TESTIMONIALS = [
  {
    name: "Mo Chaudhry",
    position: "Director",
    company: "Locum Ltd",
    rating: 5,
    image: "/clients/locumkit.png",
    link: "https://www.locumkit.com/",
    review:
      "Honestly, I wasn't sure what to expect at first, but the Computerized AI team has been fantastic. They're easy to work with, super patient, and really know their stuff. I can already see the difference in how I manage things day to day. It feels good knowing I've got the right people backing me.",
  },
  {
    name: "Marcus Johnson",
    position: "CEO",
    company: "Job Sure Pathways",
    rating: 5,
    image: "/clients/jobsurepathways.png",
    link: "https://www.jobsurepathways.com/",
    review:
      "Computerized AI came in and got things moving right away. From the start, they've handled every part of the process with care and attention to detail. I felt supported throughout, and it's been amazing to see real progress in such a short time.",
  },
  {
    name: "Arham Abtahi",
    position: "Lead Counsellor",
    company: "Abtahi Counselling",
    rating: 5,
    image: "/clients/abtahiCouncelling.png",
    link: "https://www.abtahicounselling.co.uk/",
    review:
      "The Computerized AI team has been wonderful. They are very efficient, flexible and patient with all the issues I was experiencing. I feel like I am in safe hands and can already see the results for the services I'm taking from them. It has transformed my practice and workflow. Thank you so much for the brilliant services.",
  },
  {
    name: "Sarmad",
    position: "Co-Owner",
    company: "Fitrow",
    rating: 5,
    image: "/clients/fitrow.png",
    link: "https://fitlab.computerized.ai/",
    review:
      "Before working with Computerized AI, I was constantly juggling tools that didn't quite fit and wasting time trying to make things work. They stepped in, listened to what I actually needed, and built out something that finally makes sense. It made the whole experience feel easy and straightforward, which I really appreciated.",
  },
];

export const SOCIALS = [
  { label: "Twitter / X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Instagram", href: "https://instagram.com" },
];
