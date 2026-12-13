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
  experience: "4.5+ Years of Experience",
  socials: {
    linkedin: "https://www.linkedin.com/in/sourabh-gupta-a72b67187",
    github: "https://github.com/sgbro",
    instagram: "https://www.instagram.com/peanut_buttterrrrrr",
    instagramHandle: "@peanut_buttterrrrrr",
    email: "mailto:sourabhgupta815@gmail.com"
  },
  // DRAFT: written from the role and skills listed on this site. Replace with your own words.
  about: [
    "I'm a full stack developer with 4.5+ years of experience building web and mobile products end to end, from React and React Native front ends to Node.js and Java services backed by MongoDB and PostgreSQL.",
    "I enjoy turning rough ideas into reliable, scalable applications, and lately I've been exploring how AI can make products smarter, as in IntervueAI, my real-time mock interview platform.",
  ],
};

// DRAFT: every entry below is a placeholder until real details are filled in.
// Newest first. `points` are short achievement bullets.
export const EXPERIENCE = [
  {
    company: "TODO: Current company",
    role: "Full Stack Developer",
    period: "TODO: Start – Present",
    location: "TODO: City / Remote",
    points: [
      "TODO: Biggest thing you built or owned here.",
      "TODO: A measurable result (users, performance, revenue).",
    ],
    tech: ["React", "Node.js"],
  },
  {
    company: "TODO: Previous company",
    role: "TODO: Role",
    period: "TODO: Start – End",
    location: "TODO: City / Remote",
    points: ["TODO: Key contribution."],
    tech: ["React Native", "Java"],
  },
];

export const SKILLS = [
  { name: "React", category: "Frontend", level: 90 },
  { name: "React Native", category: "Frontend", level: 85 },
  { name: "JavaScript", category: "Frontend", level: 90 },
  { name: "TypeScript", category: "Frontend", level: 80 },
  { name: "HTML/CSS", category: "Frontend", level: 95 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "Java", category: "Backend", level: 85 },
  { name: "MongoDB", category: "Backend", level: 80 },
  { name: "PostgreSQL", category: "Backend", level: 75 },
  { name: "Docker", category: "Tools", level: 60 },
];

export const PROJECTS = [
  {
    title: "IntervueAI",
    description: "Real-time mock interview platform powered by AI.",
    tags: ["React", "AI", "Node.js"],
    link: null, // TODO: live demo URL
    github: null, // TODO: repo URL
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000" // TODO: replace placeholder with a real screenshot
  },
  {
    title: "Blendy",
    description: "A social networking application for connecting people.",
    tags: ["React Native", "Firebase", "Social"],
    link: null, // TODO: live demo URL
    github: null, // TODO: repo URL
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000" // TODO: replace placeholder with a real screenshot
  },
  {
    title: "WATCHit",
    description: "A video streaming application for personal entertainment.",
    tags: ["React", "API", "Streaming"],
    link: null, // TODO: live demo URL
    github: null, // TODO: repo URL
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?auto=format&fit=crop&q=80&w=1000" // TODO: replace placeholder with a real screenshot
  }
];

export const NAV_LINKS = [
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Contact", href: "#contact" },
];
