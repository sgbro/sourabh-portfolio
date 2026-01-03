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
  name: "Abhishek Ganvir",
  role: "Full Stack Developer",
  description: "A passionate developer focusing on building smart & scalable web & mobile applications. Continuous learner aiming for the IT industry by 2027.",
  experience: "3+ Years of Learning & Building",
  socials: {
    linkedin: "https://linkedin.com/in/abhishekganvir",
    github: "https://github.com/AbhishekGanvir",
    instagram: "https://instagram.com/alright.abhi",
    email: "mailto:contact@example.com" // Placeholder as email wasn't explicit
  }
};

export const SKILLS = [
  { name: "React", category: "Frontend", level: 90 },
  { name: "React Native", category: "Frontend", level: 85 },
  { name: "JavaScript", category: "Frontend", level: 90 },
  { name: "TypeScript", category: "Frontend", level: 80 },
  { name: "HTML/CSS", category: "Frontend", level: 95 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "Express.js", category: "Backend", level: 85 },
  { name: "MongoDB", category: "Backend", level: 80 },
  { name: "PostgreSQL", category: "Backend", level: 75 },
  { name: "Docker", category: "Tools", level: 60 },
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
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Contact", href: "#contact" },
];
