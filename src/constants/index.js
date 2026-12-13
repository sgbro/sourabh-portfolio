import {
  Code,
  Layout,
  Smartphone,
  Server,
  Database,
  Globe,
  Github,
  Linkedin,
  Instagram,
  Mail,
  ExternalLink
} from "lucide-react";

export const PERSONAL_INFO = {
  name: "Sourabh Gupta",
  role: "Full Stack Developer",
  description: "A passionate FullStack developer focusing on building smart & scalable applications.",
  experience: "5+ Years of Experience",
  socials: {
    linkedin: "https://www.linkedin.com/in/sourabh-gupta-a72b67187",
    github: "https://github.com/sgbro",
    instagram: "https://www.instagram.com/peanut_buttterrrrrr",
    instagramHandle: "@peanut_buttterrrrrr",
    email: "mailto:sourabhgupta815@gmail.com"
  },
  about: [
    "I'm a software engineer with 5+ years of experience building backend and full stack systems, currently an SDE-2 at Amazon working on distributed Java microservices on AWS that power cross-border freight booking and shipment orchestration.",
    "Before Amazon I spent four years at Optum building fintech and healthcare platforms for OptumBank with Spring Boot, React and Azure, from SSO and cloud migrations to a GenAI-powered claim approval system. I started my career as a data engineer at Accenture after a B.Tech in Computer Science from NIT Rourkela.",
    "Outside work I build side projects like IntervueAI, an AI mock interview platform, and I'm especially interested in LLMs, RAG and agentic AI.",
  ],
};

// Newest first. `points` are short achievement bullets.
export const EXPERIENCE = [
  {
    company: "Amazon",
    role: "Software Development Engineer II",
    period: "May 2026 – Present",
    location: "Hyderabad, India",
    points: [
      "Build distributed Java microservices on AWS (Lambda, Step Functions, DynamoDB, SQS, CDK) powering cross-border freight booking and shipment orchestration for sellers importing into Amazon's fulfillment network.",
      "Led end-to-end delivery of a new road freight inbound product across multiple microservices and REST APIs, covering booking validation, pricing and fulfillment integration.",
      "Authored low-level designs for a multi-region logistics program and a major API migration, and drove security hardening and controlled production deployments.",
    ],
    tech: ["Java", "AWS", "DynamoDB", "Step Functions"],
  },
  {
    company: "Optum",
    role: "Senior Software Engineer",
    period: "Mar 2022 – May 2026",
    location: "Gurugram, India",
    points: [
      "Led full stack systems for OptumBank with Spring Boot, React and Azure, integrating Mastercard Data Connect for secure bank verification and better onboarding conversion.",
      "Architected SSO (Azure AD, OAuth 2.0/OIDC, SAML) and migrated authentication to Azure (AKS, API Management, Key Vault), reaching 99.9%+ uptime while retiring legacy on-prem clusters.",
      "Built a GenAI-powered health insurance claim approval system using RAG, LLMs and agentic AI.",
      "Moved legacy payment, remittance and claims systems to cloud-native, event-driven architecture, delivering 23–25% efficiency gains.",
      "Built TIN fraud detection microservices and the Provider Working Capital platform for real-time loan disbursement.",
    ],
    tech: ["Spring Boot", "React", "Azure", "Kubernetes", "LLMs"],
  },
  {
    company: "Accenture",
    role: "Data Engineering Analyst",
    period: "Jun 2021 – Feb 2022",
    location: "Gurugram, India",
    points: [
      "Engineered scalable ETL pipelines on GCP using Python for large-scale data workloads.",
      "Built real-time streaming systems with BigQuery, Dataflow and Pub/Sub for near real-time analytics.",
    ],
    tech: ["Python", "GCP", "BigQuery"],
  },
];

// Shown grouped by category, in this order: Gen AI, Backend & Cloud, Frontend.
export const SKILL_CATEGORIES = ["Gen AI", "Backend & Cloud", "Frontend"];

export const SKILLS = [
  { name: "LLMs", category: "Gen AI" },
  { name: "AI Agents", category: "Gen AI" },
  { name: "LangChain", category: "Gen AI" },
  { name: "LangGraph", category: "Gen AI" },
  { name: "RAG", category: "Gen AI" },
  { name: "Prompt Engineering", category: "Gen AI" },
  { name: "Java", category: "Backend & Cloud" },
  { name: "Spring Boot", category: "Backend & Cloud" },
  { name: "Node.js", category: "Backend & Cloud" },
  { name: "Python", category: "Backend & Cloud" },
  { name: "Kafka", category: "Backend & Cloud" },
  { name: "PostgreSQL", category: "Backend & Cloud" },
  { name: "MySQL", category: "Backend & Cloud" },
  { name: "MongoDB", category: "Backend & Cloud" },
  { name: "AWS", category: "Backend & Cloud" },
  { name: "Azure", category: "Backend & Cloud" },
  { name: "Kubernetes", category: "Backend & Cloud" },
  { name: "Docker", category: "Backend & Cloud" },
  { name: "React", category: "Frontend" },
  { name: "React Native", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "HTML/CSS", category: "Frontend" },
];

export const PROJECTS = [
  {
    title: "IntervueAI",
    description: "Real-time mock interview platform powered by AI.",
    tags: ["React", "AI", "Node.js"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000" // Placeholder
  },
  {
    title: "Blendy",
    description: "A social networking application for connecting people.",
    tags: ["React Native", "Firebase", "Social"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000" // Placeholder
  },
  {
    title: "WATCHit",
    description: "A video streaming application for personal entertainment.",
    tags: ["React", "API", "Streaming"],
    link: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?auto=format&fit=crop&q=80&w=1000" // Placeholder
  }
];

export const NAV_LINKS = [
  { title: "About", href: "#about" },
  { title: "Experience", href: "#experience" },
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];
