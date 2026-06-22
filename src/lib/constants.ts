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
  { label: "Founders", id: "founders" },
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
  { value: 150, suffix: "+", label: "Companies Worked With" },
  { value: 300, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "AI Solutions Built" },
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 20, suffix: "+", label: "Countries Served" },
] as const;

export const CLIENTS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Client ${i + 1}`,
}));

export const SERVICES = [
  {
    num: "01",
    title: "AI Development",
    description:
      "Bespoke machine-learning systems and AI products built end-to-end for your domain.",
  },
  {
    num: "02",
    title: "Business Automation",
    description:
      "Streamline operations with intelligent pipelines that eliminate manual, repetitive work.",
  },
  {
    num: "03",
    title: "AI Agents",
    description:
      "Autonomous, tool-using agents that plan and execute complex multi-step tasks.",
  },
  {
    num: "04",
    title: "Computer Vision",
    description:
      "Detection, recognition, and visual intelligence for real-world imagery and video.",
  },
  {
    num: "05",
    title: "Generative AI",
    description:
      "Text, image, and multimodal generation tailored and fine-tuned to your brand.",
  },
] as const;

export const PRODUCTS = [
  {
    id: "gym",
    name: "GymFlow",
    tagline: "AI-Powered Gym Management",
    description:
      "An all-in-one platform that automates memberships, scheduling, and member engagement with intelligent insights.",
    features: [
      "Smart membership & billing automation",
      "AI workout and nutrition recommendations",
      "Real-time attendance & class booking",
      "Predictive churn & retention analytics",
      "Trainer and equipment scheduling",
    ],
    model: "dumbbell",
  },
  // Placeholder future products with their own 3D objects
  {
    id: "chip",
    name: "EdgeCore",
    tagline: "On-Device AI Inference",
    description: "Coming soon.",
    features: [],
    model: "chip",
  },
  {
    id: "dna",
    name: "GenomeIQ",
    tagline: "AI for Bioinformatics",
    description: "Coming soon.",
    features: [],
    model: "dna",
  },
] as const;

export const FOUNDERS = {
  name: "Muhammad Talha",
  title: "Founder & CEO, Computerized.ai",
  vision:
    "We believe artificial intelligence should be accessible, practical, and transformative for every business. Our mission is to turn ambitious ideas into production-grade AI that delivers measurable impact.",
  bio: "A software engineer and AI builder with a passion for crafting elegant, intelligent systems that solve real problems at scale.",
};

export const ABOUT_BLOCKS = [
  {
    kicker: "Our Story",
    title: "Built by engineers, driven by curiosity",
    body: "Founded to close the gap between cutting-edge AI research and real business value, Computerized.ai has grown into a trusted partner for companies worldwide.",
  },
  {
    kicker: "Our Mission",
    title: "Make advanced AI practical for everyone",
    body: "We translate the frontier of machine intelligence into reliable software that teams can actually use, ship, and scale with confidence.",
  },
  {
    kicker: "Our Vision",
    title: "A future where every business runs smarter",
    body: "We imagine a world where intelligent automation frees people to focus on creativity, strategy, and the work that truly matters.",
  },
  {
    kicker: "Our Expertise",
    title: "Deep technical craft across the AI stack",
    body: "From LLMs and agents to computer vision and MLOps, our team brings hard-won expertise to every layer of modern AI systems.",
  },
  {
    kicker: "Our Growth",
    title: "Scaling impact across the globe",
    body: "300+ projects delivered across 20+ countries — and we are just getting started on the next chapter of intelligent software.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    position: "CTO",
    company: "Nexus Retail",
    rating: 5,
    review:
      "Computerized.ai delivered an AI recommendation engine that lifted our conversion by 34%. Their craft and communication were exceptional throughout.",
  },
  {
    name: "David Chen",
    position: "Head of Operations",
    company: "LogiPro",
    rating: 5,
    review:
      "They automated our entire fulfillment workflow. What took our team 40 hours a week now runs autonomously. Game-changing partnership.",
  },
  {
    name: "Aisha Khan",
    position: "Founder",
    company: "MediSync",
    rating: 5,
    review:
      "The AI agents they built integrate flawlessly with our systems. Reliable, fast, and genuinely intelligent. Couldn't recommend them more.",
  },
  {
    name: "Marcus Reed",
    position: "VP Engineering",
    company: "FinEdge",
    rating: 5,
    review:
      "From discovery to deployment, the experience felt like working with a true product team. The quality bar is incredibly high.",
  },
  {
    name: "Elena Petrova",
    position: "Product Director",
    company: "VisionWorks",
    rating: 5,
    review:
      "Their computer-vision model exceeded our accuracy targets on the first iteration. Deep expertise paired with a premium delivery experience.",
  },
  {
    name: "James Okafor",
    position: "CEO",
    company: "Brightline",
    rating: 5,
    review:
      "Computerized.ai is the rare agency that combines world-class engineering with beautiful design. They elevated our entire product.",
  },
] as const;

export const SOCIALS = [
  { label: "Twitter / X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Instagram", href: "https://instagram.com" },
];
