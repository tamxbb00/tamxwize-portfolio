/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Tamil Deepa Sudar',
  brand: 'Tamxwize',
 pageTitle: 'TAMX Wize Technologies | Code Bold. Design Loud.',
  role: 'Founder & CEO · Cyber Security · Quantum Computing',
  email: 'tamxwizetechnologies@gmail.com',
  phone: '+91 7092626484',
  whatsappMessage: 'Hi Tamil, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'FOUNDER & CEO • CYBER SECURITY • QUANTUM COMPUTING',
  headline: 'TAMIL DEEPA SUDAR',
  roles: ['CYBER SECURITY STUDENT', 'QUANTUM COMPUTING ENTHUSIAST'] as [string, string],
 tagline: 'Founder of TAMX Wize Technologies. I build secure software and explore quantum computing.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg',
  imageAlt: 'Portrait of Tamil Deepa Sudar',
  imagePosition: '69% center',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'I BUILD, BREAK AND SECURE THE DIGITAL WORLD',
  redWords: ['BREAK', 'SECURE'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Founder · Cyber Security · Quantum Computing',
  portrait: '/media/profile.webp',
  portraitAlt: 'Portrait of Tamil Deepa Sudar',
  portraitCaption: 'Founder & CEO, TAMX Wize Technologies',
  paragraphs: [
    "I'm Tamil Deepa Sudar, founder and CEO of TAMX Wize Technologies and a B.E. CSE student specialising in Cyber Security. I taught myself web development from 2021 and have built web apps, AI tools and security tools, including CyberShield Suite and TAMX Vault.",
    "My story started with a 'no'. I was refused a seat in a school crash course, earned it by fixing a Wi-Fi problem, and went on to build my school's 125th Annual Day website. Today I secure systems and explore quantum computing, because I want to understand how the next generation of computers will break and protect data. I didn't wait for the right setup. I built with what I had.",
  ],
technologies: [
  // Software
  'Python', 'Flask', 'JavaScript', 'HTML & CSS', 'Cryptography',
  'Gemini API', 'Hugging Face API', 'Figma',
  // Systems & networking
  'Linux', 'Ubuntu', 'Termux', 'Networking', 'OS Installation',
  // Hardware & electronics
  'Electrical Basics', 'Electronics', 'Hardware Repair', 'Troubleshooting',
  // Emerging
  'Quantum Computing',
],
  focus: ['Cyber Security', 'Quantum Computing', 'Web Development'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/tamxbb00' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/tamil-deepa-sudar-225093431' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/spideyygwen.x' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Cyber Security',             category: 'Vulnerability Scanning · Phishing & Log Analysis', level: 'Developing' },
  { name: 'Web Development',            category: 'HTML · CSS · JavaScript · React',                  level: 'Proficient' },
  { name: 'Python & Flask',             category: 'Backend APIs · Automation · ML Basics',            level: 'Basics' },
  { name: 'Cryptography & Secure Apps', category: 'AES-256 · PBKDF2 · Password Vaults',               level: 'Basics' },
  { name: 'Electrical & Electronics',   category: 'Hardware Repair · Circuits · IoT (ESP32)',         level: 'Proficient' },
  { name: 'Quantum Computing',          category: 'Fundamentals · Security Impact',                   level: 'Exploring' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = ['Python', 'JavaScript', 'React', 'SQLite', 'Three.js', 'GSAP', 'Flask', 'Linux'];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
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
    id: 'cybershield-suite',
    kind: 'software',
    title: 'CyberShield Suite',
    subtitle: 'Six security tools, one dashboard',
    category: 'Cyber Security',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description: 'One dashboard with six live security modules: Ransomware Monitor, Vulnerability Scanner, Phishing Detector (ML), CipherVault password manager, Log Analyzer and SentinelWatch honeypot. Demo mode keeps the public version safe.',
    tags: ['Python', 'Flask', 'Scikit-learn', 'Cryptography'],
    liveUrl: 'https://cybershield-suite-ngf9.onrender.com/',
  },
  {
    id: 'agriconnect',
    kind: 'software',
    title: 'AgriConnect',
    subtitle: 'AI + IoT smart farming platform',
    category: 'AI · IoT',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description: 'Diagnoses crop disease from one photo, gives weather advice, controls irrigation from soil sensors and reads the result to farmers in their own language.',
    tags: ['React', 'Python', 'ESP32-CAM', 'Open-Meteo'],
    liveUrl: 'https://tamxbb00.github.io/Agriconnect/',
  },
  {
    id: 'tamx-ai-image-generator',
    kind: 'software',
    title: 'Tamx AI Image Generator',
    subtitle: 'Text prompt to image',
    category: 'AI Tool',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description: 'Type a prompt and get an AI-generated image, with download and reset buttons in a neon sci-fi interface.',
    tags: ['JavaScript', 'AI API', 'CSS'],
    liveUrl: 'https://tamxbb00.github.io/tamxAi-image/',
  },
  {
    id: 'tamxpert-ai',
    kind: 'software',
    title: 'TamXpert AI',
    subtitle: 'Chat assistant with a clean UI',
    category: 'AI Assistant',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description: 'A conversational AI assistant with a gradient chat interface, typing indicator and message history.',
    tags: ['JavaScript', 'AI API', 'CSS'],
    liveUrl: 'https://tamxbb00.github.io/TamXpert-AI/',
  },
  {
    id: 'vasan-bb',
    kind: 'software',
    title: 'Vasan BB',
    subtitle: 'Basketball athlete website',
    category: 'Web Design',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description: 'A bold personal website for a basketball player with a hero slider, coaching services, skill bars and animated stats.',
    tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://tamxbb00.github.io/Vasan_bb/',
  },
  {
    id: 'birthday-surprise-2',
    kind: 'software',
    title: 'Birthday Surprise 2.0',
    subtitle: 'Interactive birthday experience',
    category: 'Creative Web',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description: 'A gift-box opening, a personalised name prompt, animated messages and a rotating 3D photo gallery.',
    tags: ['JavaScript', 'CSS', '3D Gallery'],
    liveUrl: 'https://tamxbb00.github.io/Love--HBD/',
  },
  {
    id: 'jancy-hearts-home',
    kind: 'software',
    title: 'Jancy - My Hearts Home',
    subtitle: 'A birthday surprise in one page',
    category: 'Creative Web',
    poster: '/assets/thumbnails/project-7-1.jpg',
    description: 'A romantic birthday page with a love note, a vinyl-style song player, a pencil-sketch portrait viewer and a closing letter.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Audio'],
    liveUrl: 'https://tamxbb00.github.io/Jancy-/',
  },
  {
    id: 'tamil-deepa-sudar-portfolio',
    kind: 'software',
    title: 'Tamil Deepa Sudar Portfolio',
    subtitle: 'My first personal portfolio',
    category: 'Portfolio',
    poster: '/assets/thumbnails/project-8-1.jpg',
    description: 'Dark animated portfolio with a typing hero, particle network background, skills, services and a contact section.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://tamxbb00.github.io/tamxwize.com/#',
  },
  {
    id: 'tamx-vault',
    kind: 'software',
    title: 'TAMX Vault',
    subtitle: 'Encrypt, store and share files',
    category: 'Cyber Security',
    poster: '/assets/thumbnails/project-9-1.jpg',
    description: 'Locks any file with a password in your browser using AES-256-GCM, then stores it in a cloud vault and shares it by private link. The server only ever sees scrambled bytes.',
    tags: ['Python', 'AES-256-GCM', 'PBKDF2', 'JavaScript'],
    liveUrl: 'https://tamxwizetechnologies.pythonanywhere.com/',
  },
];

/* ───────────── 8. SERVICES ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Web Development', description: 'Hand-coded websites from scratch, no templates. From portfolios to full school sites.', bestFor: 'Shops · Students · Startups', featured: true },
  { id: 'service-2', title: 'Networking & Setup', description: 'Wi-Fi fixes, software installs and system setup that just works.', bestFor: 'Homes · Small offices', featured: false },
  { id: 'service-3', title: 'Linux Setup', description: 'Termux on Android and Ubuntu on laptop, ready for your cybersecurity start.', bestFor: 'Beginners', featured: false },
  { id: 'service-4', title: 'Hardware Repair', description: 'Laptop and phone hardware faults diagnosed and fixed.', bestFor: 'Everyone', featured: false },
  { id: 'service-5', title: 'Software Repair', description: 'OS reinstall, virus removal, slow or crashing systems brought back to life.', bestFor: 'Everyone', featured: false },
  { id: 'service-6', title: 'Electronics Repair', description: 'Chargers, speakers, small gadgets and circuit-level faults.', bestFor: 'Everyone', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 10, suffix: '+', label: 'Projects Built',
    desc: 'Web apps, AI tools and security projects, all live and working.' },
  { id: 'stat-2', value: 5, suffix: '+', label: 'Years Learning',
    desc: 'Coding, electronics and cyber security, learned by building.' },
  { id: 'stat-3', value: 3, suffix: '+', label: 'Security Tools Shipped',
    desc: 'CyberShield Suite, TAMX Vault and encryption tools.' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
