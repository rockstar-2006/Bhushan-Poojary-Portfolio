export interface StatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface SkillArea {
  id: string;
  index: string;
  title: string;
  count: number;
  sprite: "monitors" | "gears" | "cube3d" | "phone" | "database" | "key" | "rocket";
  tools: { id: string; name: string; moduleCode: string }[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  dateOrClient: string;
  tone: "ink" | "cream" | "white";
  description: string;
  highlights: string[];
  tech: string[];
  accentHue: string;
  codeUrl?: string;
  liveUrl?: string;
  downloadLabel?: string;
}

export interface MoreWorkCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  countLabel: string;
  sprite: "globe" | "terminal" | "mobile" | "puzzle";
  accentBorder?: boolean;
  items: {
    name: string;
    description: string;
    tech: string;
    linkLabel: string;
    href: string;
  }[];
}

export interface ExperienceItem {
  slot: string;
  role: string;
  company: string;
  companyUrl: string;
  monogram: string;
  period: string;
  type: string;
  location: string;
  isCurrent: boolean;
  summary: string;
  bullets: string[];
  tech: string[];
}

export const PORTFOLIO_PROFILE = {
  brandLogo: "<Bhushan/P>",
  firstName: "BHUSHAN",
  fullName: "BHUSHAN POOJARY",
  tapeLabel: "POOJARY · AI & FULL-STACK",
  roleTitle: "AI & Data Science Undergraduate · Full-Stack & AI Engineer",
  bio: "Final-year AI & Data Science student who builds and ships real products — multi-agent AI systems with Google ADK, real-time Next.js apps, and computer vision in Python.",
  location: "SMVITM, Udupi · Karnataka, India · Open to Work",
  coordinates: "13.34°N · 74.74°E",
  versionTag: "PORTFOLIO · 2026 · NO. 01",
  email: "bhushan.poojary2006@gmail.com",
  phone: "+91 73817 09385",
  whatsappUrl: "https://wa.me/917381709385",
  discordHandle: "bhushan.poojary",
  availability: "Open for Full-Time & AI/Full-Stack Roles",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/" },
    { label: "GitHub", href: "https://github.com/rockstar-2006" },
    { label: "LeetCode", href: "https://leetcode.com/u/NyYdc4RBn5/" },
    { label: "Instagram", href: "https://www.instagram.com/_vinu_.4/" },
    { label: "Discord", href: "#discord" },
  ],
};

export const MARQUEE_TOP = [
  "GOOGLE ADK",
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "THREE.JS",
  "FASTAPI",
  "PYTHON",
  "YOLOV8",
  "MONGODB ATLAS",
  "FIREBASE",
  "REDIS",
  "DOCKER",
];

export const MARQUEE_BOTTOM = [
  "5+ HACKATHON WINS",
  "BUILDING JOURNEYBUDDY.AI",
  "NAIN 2.0 FUNDED (₹5L)",
  "AI · FULL-STACK · ANDROID",
];

export const ABOUT_CONTENT = {
  leadWords:
    "Final-year AI & Data Science undergraduate at SMVITM Udupi shipping production web platforms, multi-agent AI workflows, and real-time computer vision systems.",
  col1: "From handling 3,000+ concurrent student voters on the SMVITM Live Election Portal to building parallel Google ADK agents for JourneyBuddy.ai, I focus on real-world reliability and clean UX.",
  col2Prefix: "My approach is simple: ",
  col2Highlight: "ship real products, win consecutive hackathons, and iterate fast.",
  stats: [
    { value: 500, suffix: "+", label: "Active users shipped across live college fest & production platforms" },
    { value: 3000, suffix: "+", label: "Concurrent student voters served with zero downtime on Election Portal" },
    { value: 5, prefix: "₹", suffix: "L", label: "Government NAIN 2.0 funding secured for Project SoilSense" },
    { value: 5, suffix: "+", label: "Consecutive national & state hackathon wins (2024–2026)" },
  ] as StatItem[],
};

// 7 areas totaling exactly 35 tools mapped 1-to-1 onto KeycapOrb
export const SKILL_AREAS: SkillArea[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    count: 7,
    sprite: "monitors",
    tools: [
      { id: "python", name: "Python", moduleCode: "PY" },
      { id: "ts", name: "TypeScript", moduleCode: "TS" },
      { id: "js", name: "JavaScript", moduleCode: "JS" },
      { id: "java", name: "Java", moduleCode: "JAV" },
      { id: "sql", name: "SQL", moduleCode: "SQL" },
      { id: "c", name: "C", moduleCode: "C" },
      { id: "dart", name: "Dart", moduleCode: "DRT" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend & 3D",
    count: 5,
    sprite: "cube3d",
    tools: [
      { id: "nextjs", name: "Next.js 16", moduleCode: "NXT" },
      { id: "react", name: "React 19", moduleCode: "RCT" },
      { id: "three", name: "Three.js / R3F", moduleCode: "3JS" },
      { id: "tailwind", name: "Tailwind CSS", moduleCode: "TWD" },
      { id: "htmlcss", name: "HTML5 / CSS3", moduleCode: "HTM" },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend & APIs",
    count: 6,
    sprite: "gears",
    tools: [
      { id: "node", name: "Node.js", moduleCode: "NOD" },
      { id: "express", name: "Express.js", moduleCode: "EXP" },
      { id: "fastapi", name: "FastAPI", moduleCode: "FAP" },
      { id: "flask", name: "Flask / Django", moduleCode: "FLK" },
      { id: "ws", name: "WebSockets", moduleCode: "WSS" },
      { id: "sse", name: "SSE / REST", moduleCode: "SSE" },
    ],
  },
  {
    id: "aiml",
    index: "04",
    title: "AI / ML & Vision",
    count: 6,
    sprite: "rocket",
    tools: [
      { id: "adk", name: "Google ADK", moduleCode: "ADK" },
      { id: "agents", name: "Multi-Agent", moduleCode: "AGT" },
      { id: "openai", name: "OpenAI", moduleCode: "OAI" },
      { id: "gemini", name: "Gemini API", moduleCode: "GEM" },
      { id: "tf", name: "TensorFlow", moduleCode: "TFL" },
      { id: "yolo", name: "YOLOv8", moduleCode: "YLO" },
    ],
  },
  {
    id: "databases",
    index: "05",
    title: "Databases & Cache",
    count: 4,
    sprite: "database",
    tools: [
      { id: "mongo", name: "MongoDB Atlas", moduleCode: "MDB" },
      { id: "firebase", name: "Firebase / Firestore", moduleCode: "FIR" },
      { id: "mysql", name: "MySQL", moduleCode: "MYS" },
      { id: "redis", name: "Redis", moduleCode: "RDS" },
    ],
  },
  {
    id: "auth",
    index: "06",
    title: "Auth & Security",
    count: 3,
    sprite: "key",
    tools: [
      { id: "nextauth", name: "NextAuth / OAuth", moduleCode: "OAU" },
      { id: "rbac", name: "RBAC / JWT", moduleCode: "RBC" },
      { id: "sha", name: "SHA-256 Vault", moduleCode: "SHA" },
    ],
  },
  {
    id: "cloud",
    index: "07",
    title: "Cloud & Integrations",
    count: 4,
    sprite: "phone",
    tools: [
      { id: "git", name: "Git / GitHub", moduleCode: "GIT" },
      { id: "docker", name: "Docker", moduleCode: "DCK" },
      { id: "vercel", name: "Vercel / GCP", moduleCode: "GCP" },
      { id: "razorpay", name: "Razorpay / WhatsApp", moduleCode: "PAY" },
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "journeybuddy",
    title: "Journey Buddy AI",
    category: "MULTI-AGENT AI",
    dateOrClient: "2026 – Present · Live",
    tone: "ink",
    accentHue: "#FF5A1F",
    description:
      "AI assistant matching users with global study, work, travel, and volunteering programs using parallel Google ADK agents.",
    highlights: [
      "Multi-agent architecture in Google ADK streaming live answers via SSE",
      "Extended assistant to WhatsApp Business API for multi-turn chats",
      "Interactive Leaflet maps & Scrapy pipelines for real-time listings",
    ],
    tech: ["Next.js", "TypeScript", "Google ADK", "Python", "MongoDB Atlas"],
    liveUrl: "https://journeybuddy.ai",
  },
  {
    id: "varnothsava",
    title: "Varnothsava Fest Portal",
    category: "LIVE PLATFORM · 500+ USERS",
    dateOrClient: "Mar 2026 · College Fest",
    tone: "cream",
    accentHue: "#FF5A1F",
    description:
      "Official college fest platform handling registrations, Razorpay payments, QR ticket validation, and 3D visuals.",
    highlights: [
      "Supported 500+ concurrent users during college fest registration peaks",
      "Razorpay API with HMAC server-side verification & QR passes",
      "Scaled with Gemini AI, Upstash Redis rate limiting, and Edge SSR",
    ],
    tech: ["Next.js 16", "React 19", "Three.js", "Razorpay", "Redis"],
    codeUrl: "https://github.com/rockstar-2006/Varnothsava---College-Fest-Website-",
    liveUrl: "https://varnothsava-smvitm.vercel.app/",
  },
  {
    id: "election-portal",
    title: "SMVITM Live Election Portal",
    category: "CIVIC TECH · 3,000+ VOTERS",
    dateOrClient: "2026 · Zero Downtime",
    tone: "white",
    accentHue: "#FF5A1F",
    description:
      "Secure college council online voting system with SHA-256 secret-ballot vault and a live TV-style results dashboard.",
    highlights: [
      "Served 3,000+ simultaneous student voters with sub-second ballots",
      "Atomic Firestore transactions + SHA-256 hashes separate identity from vote",
      "Automated council bylaws (multi-seat posts & 1 boy + 1 girl quota)",
    ],
    tech: ["Next.js 16", "React 19", "Firebase Admin", "Firestore", "NextAuth.js"],
    codeUrl: "https://github.com/rockstar-2006",
    liveUrl: "https://smvitm-election.vercel.app/auth/signin",
  },
  {
    id: "asv-portal",
    title: "ASV Volunteer Portal",
    category: "CAMPUS PWA",
    dateOrClient: "2026 · 4-Role RBAC",
    tone: "ink",
    accentHue: "#FF5A1F",
    description:
      "Centralized volunteer, event, and coordinator management PWA with bulk Excel sync and WhatsApp QR alerts.",
    highlights: [
      "4-role RBAC (Super Admin, SWO, Faculty Coordinator, ASV Head)",
      "Bulk Excel upload, de-duplication, hour crediting & one-click PDF/XLSX",
      "Installable PWA with cached real-time Firestore sync & push alerts",
    ],
    tech: ["Next.js 16", "TypeScript", "Firestore", "Resend", "jsPDF"],
    codeUrl: "https://github.com/rockstar-2006",
    liveUrl: "https://asv.sode-edu.in/",
  },
  {
    id: "matri-sanket",
    title: "Matri (Sanket AI)",
    category: "3D SIGN LANGUAGE AI",
    dateOrClient: "2026 · WebGL + WebRTC",
    tone: "cream",
    accentHue: "#FF5A1F",
    description:
      "Real-time bridge between hearing and deaf users powered by an animated 3D sign-language avatar and voice cloning.",
    highlights: [
      "3D skeleton animation, fingerspelling, and lip-sync in Three.js / R3F",
      "LiveKit + WebRTC real-time calls with multilingual translation",
      "Integrated ElevenLabs voice cloning & Firebase authentication",
    ],
    tech: ["Next.js", "Three.js", "LiveKit", "WebRTC", "ElevenLabs"],
    liveUrl: "https://sanket-ai-slxy.onrender.com/",
  },
  {
    id: "guardian",
    title: "Guardian AI Surveillance",
    category: "COMPUTER VISION",
    dateOrClient: "Mar 2025 · Real-Time",
    tone: "white",
    accentHue: "#FF5A1F",
    description:
      "Intelligent camera monitoring system detecting anomalous activity in real time via YOLOv8 and CNN-LSTM.",
    highlights: [
      "Combined YOLOv8 object detection with CNN-LSTM frame-sequence analysis",
      "Sub-second anomaly alerts streamed over FastAPI WebSockets",
      "Built for automated campus & perimeter safety monitoring",
    ],
    tech: ["Python", "YOLOv8", "CNN-LSTM", "FastAPI", "WebSockets"],
    codeUrl: "https://github.com/rockstar-2006",
  },
  {
    id: "mindshift",
    title: "MindShift AI",
    category: "ANDROID + TFLITE",
    dateOrClient: "Nov 2025 · Mobile AI",
    tone: "ink",
    accentHue: "#FF5A1F",
    description:
      "On-device Android app that detects negative social media content and responds with supportive multilingual voice guidance.",
    highlights: [
      "On-device negative content classifier running on TensorFlow Lite",
      "Context-aware empathetic responses powered by Gemini API",
      "Multilingual spoken guidance synthesized via Murf AI",
    ],
    tech: ["Android", "Java", "TensorFlow Lite", "Gemini API", "Murf AI"],
    codeUrl: "https://github.com/rockstar-2006",
  },
  {
    id: "smartquiz",
    title: "SmartQuiz AI",
    category: "EDTECH PLATFORM",
    dateOrClient: "Sep 2024 · MERN",
    tone: "cream",
    accentHue: "#FF5A1F",
    description:
      "Role-based online assessment portal where faculty author quizzes and students take timed evaluations.",
    highlights: [
      "JWT authentication with dedicated faculty and student dashboards",
      "Automated grading, analytics, and responsive test-taking interface",
      "Clean REST API architecture backed by Express.js and MongoDB",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    codeUrl: "https://github.com/rockstar-2006",
    liveUrl: "https://faculty-quiz-management-system.vercel.app/login",
  },
];

export const MORE_WORK_CATEGORIES: MoreWorkCategory[] = [
  {
    id: "web-platforms",
    code: "CATEGORY 01 / 04",
    title: "Web Platforms & Client Builds",
    summary: "Live institutional portals, appointment systems, and business websites shipped in 2026.",
    countLabel: "04 projects",
    sprite: "globe",
    items: [
      {
        name: "Vichara Appointment System",
        description: "College appointment & scheduling platform built for SMVITM.",
        tech: "Next.js, TypeScript, Firebase",
        linkLabel: "Live demo",
        href: "https://vichaara.vercel.app/",
      },
      {
        name: "Asare Counseling Cell",
        description: "Student counseling cell portal for SMVITM Bantakal.",
        tech: "React, Tailwind CSS, Node.js",
        linkLabel: "Live demo",
        href: "https://aasare.sode-edu.in/",
      },
      {
        name: "College Website Chatbot",
        description: "AI-powered RAG chatbot answering campus & admission queries.",
        tech: "Python, Gemini API, RAG",
        linkLabel: "Live demo",
        href: "https://smvitm.sode-edu.in/",
      },
      {
        name: "Shivbhuvara Lodge Website",
        description: "Responsive hospitality & booking website for Udupi lodge.",
        tech: "Next.js, Tailwind CSS",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
    ],
  },
  {
    id: "hackathon-builds",
    code: "CATEGORY 02 / 04",
    title: "Funded & Hackathon Prototypes",
    summary: "Award-winning prototypes across NAIN 2.0, Anveshana, Infosys, and state hackathons.",
    countLabel: "04 projects",
    sprite: "terminal",
    items: [
      {
        name: "Project SoilSense (NAIN 2.0)",
        description: "Selected under Karnataka NAIN 2.0 with ₹5 Lakh product funding.",
        tech: "IoT, Python, ML, Cloud",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
      {
        name: "CropMate",
        description: "Smart crop advisory and disease detection assistant.",
        tech: "Python, TensorFlow, React",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
      {
        name: "Ambucare+",
        description: "Rapid emergency ambulance dispatch & hospital routing app.",
        tech: "React, Maps API, Node.js",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
      {
        name: "HPL & Hackothsava UI",
        description: "Hackathon Premier League & Hackothsava event platforms.",
        tech: "Next.js, TypeScript, Tailwind",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
    ],
  },
  {
    id: "awards-wins",
    code: "CATEGORY 03 / 04",
    title: "Key Hackathon & Expo Wins",
    summary: "Highlights from 30+ national, state, and campus competitions (2023–2026).",
    countLabel: "04 milestones",
    sprite: "mobile",
    items: [
      {
        name: "Infosys Project Exhibition — 1st Place",
        description: "Secured 1st place at Infosys Mudipu Campus (Aug 2025).",
        tech: "National · 1st Place",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "Srinivas SIT Envision & JNNCE — 1st Place",
        description: "1st place at Envision Hackathon (May 2025) & JNNCE CS (Dec 2024).",
        tech: "State & National · 1st Place",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "Anveshana (2023–2026)",
        description: "Best Project (2023), 1st Place Dharwad & Bangalore (2024), 2nd (2025).",
        tech: "National & State · Multi-Winner",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "IEEE Eureka Pune — Top 10 Finalist",
        description: "Selected among Top 10 National Finalists in Nov 2024.",
        tech: "National Finalist · Pune",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
    ],
  },
  {
    id: "leadership",
    code: "CATEGORY 04 / 04",
    title: "Leadership & Community",
    summary: "Leading AI clubs, IEEE CS chapter operations, hackathons, and technical workshops.",
    countLabel: "04 roles",
    sprite: "puzzle",
    accentBorder: true,
    items: [
      {
        name: "Ignite AI Club & Workshop Lead",
        description: "Mentored students in AI/ML and led live RAG Chatbot workshops.",
        tech: "RAG Architecture · AI Mentorship",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "IEEE CS Association Manager",
        description: "Managed IEEE Computer Society college chapter & technical events.",
        tech: "IEEE CS · SMVITM",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "Prompt to Product & Pitch-a-thon Lead",
        description: "Organized 84-team Prompt to Product hackathon & 23-team Pitch-a-thon.",
        tech: "100+ Participants · Ops",
        linkLabel: "LinkedIn",
        href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/",
      },
      {
        name: "Varnothsava & Hackothsava Web Lead",
        description: "Headed website operations, idea submissions, and check-ins.",
        tech: "Event Tech · Web Ops",
        linkLabel: "GitHub",
        href: "https://github.com/rockstar-2006",
      },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    slot: "SAVE_02",
    role: "Full-Stack + AI Engineer Intern",
    company: "ANTARITA DIGITAL CLOUD PVT. LTD.",
    companyUrl: "https://journeybuddy.ai",
    monogram: "AD",
    period: "Apr 2026 – Present",
    type: "Internship · Kundapura / Remote",
    location: "Kundapura, Karnataka",
    isCurrent: true,
    summary:
      "Owning features end-to-end — from database and FastAPI/Node services to React UI — for Journeybuddy.ai, a live AI travel and opportunity assistant.",
    bullets: [
      "Developing Journeybuddy.ai with React, FastAPI, Firebase, and multi-agent Google ADK workflows",
      "Extended the AI assistant to WhatsApp via WhatsApp Business API for multi-turn conversations",
      "Collaborating in agile sprints, documenting technical specs, and shipping weekly releases",
    ],
    tech: ["React", "FastAPI", "Python", "Google ADK", "Firebase", "WhatsApp API"],
  },
  {
    slot: "SAVE_01",
    role: "Frontend Developer Intern",
    company: "SYSTEMTRON ONLINE INTERNSHIP",
    companyUrl: "https://github.com/rockstar-2006",
    monogram: "ST",
    period: "Feb 2024 – Mar 2025",
    type: "Internship · Remote",
    location: "Remote, India",
    isCurrent: false,
    summary:
      "Built responsive, mobile-friendly web interfaces and interactive frontend applications connected to live REST APIs.",
    bullets: [
      "Developed modular, responsive UI components using HTML5, CSS3, and modern JavaScript",
      "Implemented clean DOM manipulation, event-driven state logic, and REST API integrations",
      "Optimized client-side rendering and asset loading for smooth mobile performance",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Responsive UI"],
  },
];

export const EDUCATION_ITEM = {
  period: "Aug 2023 → Jun 2027",
  degree: "B.E. in Artificial Intelligence & Data Science",
  institution: "Shri Madhwa Vadiraja Institute of Technology and Management, Udupi",
  metricLabel: "CGPA (In Progress)",
  metricValue: "7.33 / 10",
};

export const RECOGNITION_ITEMS = [
  {
    year: "2025",
    title: "Project SoilSense — NAIN 2.0",
    subtitle: "Selected with ₹5 Lakh Government Funding for product development",
    sprite: "trophy" as const,
  },
  {
    year: "2025",
    title: "Infosys & Hackathon 1st Places",
    subtitle: "1st at Infosys Mudipu, Srinivas Envision & JNNCE CS (5+ wins)",
    sprite: "medal" as const,
  },
];
