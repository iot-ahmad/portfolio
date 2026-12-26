export const PROFILE = {
  name: "Ahmad Al-Batayneh",
  initials: "AB",
  roles: "IoT Engineer · Full-Stack Developer · Project Lead",
  tagline: "Think. Build. Explore.",
  statement: "I build ideas into reality.",
  aboutStatement: "Screens that talk to the real world.",
  bio: [
    "Most developers build for screens. I build for screens that talk to the real world. Studying IoT Engineering at Al-Balqa Applied University (Class of 2027), I design where a browser meets a circuit board — combining ESP32 embedded systems, cloud telemetry, and modern full-stack interfaces.",
    "As Founder & Project Lead of IoT365 and a Full-Stack Web Developer Apprentice at psyai.wellbeing, I hold Huawei's HCIA-IoT V3.0 certification and engineer with a security-first mindset shaped by Cyber Warriors CTF training.",
  ],
  manifesto:
    "Most developers build for screens. I build for screens that talk to the real world — connecting ESP32 microcontrollers, real-time MQTT clouds, AI pipelines, and high-craft web interfaces.",
  email: "albtaynta48@gmail.com",
  github: "https://github.com/iot-ahmad",
  githubRepos: "https://github.com/iot-ahmad?tab=repositories",
  linkedin: "https://www.linkedin.com/in/ahmad-al-batayneh",
  instagram: "https://www.instagram.com/6.5.2004_/",
  location: "Amman, Jordan",
  year: 2026,
};

export interface ProjectItem {
  title: string;
  wip?: boolean;
  note?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  items: ProjectItem[];
  status?: string;
  url: string;
  art: "gharbal" | "circuit" | "gaming";
}

export const PROJECTS: Project[] = [
  {
    id: "gharbal",
    name: "GHARBAL",
    tagline: "From raw data to clear insights",
    category: "Data Engineering / Data Preparation",
    year: "2026",
    description:
      "A local-first, offline-resilient data preparation platform designed to transform raw data into clean, structured, analysis-ready datasets. It unifies multi-source ingestion, cleaning pipelines, and dataset workflows in one environment.",
    items: [
      { title: "Import data from APIs, databases, JSON, Excel, and CSV" },
      { title: "Data integration and dataset management" },
      { title: "Data cleaning and transformation" },
      { title: "Data processing and preparation" },
      { title: "AI-assisted data reviewing", wip: true, note: "(under development)" },
      { title: "Metadata enrichment", wip: true, note: "(exploratory)" },
    ],
    status: "Under Development",
    url: "https://github.com/iot-ahmad?tab=repositories",
    art: "gharbal",
  },
  {
    id: "iot365",
    name: "IoT365",
    tagline: "Build. Simulate. Connect.",
    category: "Internet of Things / Cloud Platform",
    year: "2026",
    description:
      "Founder & Project Lead — an integrated smart IoT cloud platform connecting embedded microcontrollers via Wi-Fi and MQTT telemetry with UID device pairing, Wokwi simulation, OLED hardware diagnostics, and interactive real-time dashboards.",
    items: [
      { title: "End-to-end Wi-Fi & MQTT architecture (HiveMQ broker)" },
      { title: "ESP32 & Arduino starter firmware with Wokwi simulations" },
      { title: "UID device pairing & real-time telemetry dashboards" },
      { title: "Adafruit SSD1306 OLED local status & hardware debugging" },
      { title: "Automated device monitoring & alert workflows" },
      { title: "Full-stack React, TypeScript & Express cloud platform" },
    ],
    url: "https://iot365.tech/",
    art: "circuit",
  },
  {
    id: "zenithgames",
    name: "ZENITHGAMES",
    tagline: "Level Up — 25+ Browser Games",
    category: "Gaming / Multi-Game Web Platform",
    year: "2026",
    description:
      "A production multi-game web platform hosting 25+ playable browser games on a custom domain — combining original JavaScript games built from scratch with curated arcade titles inside a fast, responsive React interface.",
    items: [
      { title: "25+ playable games unified on a custom production domain" },
      { title: "Original JavaScript game engines & mechanics from scratch" },
      { title: "Responsive React, HTML5 & CSS3 interactive arcade UI" },
      { title: "Smooth zero-friction navigation across desktop & mobile" },
    ],
    url: "https://zenithgames.me/",
    art: "gaming",
  },
];

export interface AdditionalProject {
  id: string;
  name: string;
  tag: string;
  year: string;
  description: string;
  stack: string[];
  url?: string;
  highlight?: string;
}

export const MORE_PROJECTS: AdditionalProject[] = [
  {
    id: "esp32-voice-ai",
    name: "ESP32 AI Voice Assistant",
    tag: "Distributed Embedded AI",
    year: "2025",
    description:
      "Solved ESP32 local audio constraints via distributed architecture: browser voice capture → Python Flask + Groq (Whisper & LLaMA 3) + gTTS → C++ ESP32 I2S audio output with animated SSD1306 OLED eyes.",
    stack: ["ESP32", "C++", "Python", "Flask", "LLaMA / Groq", "I2S"],
    url: "https://github.com/iot-ahmad/smart-assistant-with-esp32",
  },
  {
    id: "nasa-space-apps",
    name: "NASA Space Apps — Team PIRX",
    tag: "Satellite Data Harmonization",
    year: "2026",
    highlight: "11th Place Tied · Irbid 2026",
    description:
      "Built 'Harmonization of MODIS and VIIRS Hot Spots' for NASA Space Apps Challenge Irbid 2026 — reconciling thermal satellite observations into a unified environmental analysis tool.",
    stack: ["NASA Data", "MODIS / VIIRS", "Data Visualization", "Web App"],
    url: "https://batayneh.work/",
  },
  {
    id: "dalil",
    name: "DALIL (دليل)",
    tag: "Interactive Jordan Travel Guide",
    year: "2026",
    description:
      "Responsive Jordan travel discovery platform and interactive route builder backed by Firebase and Firestore for real-time destination curation.",
    stack: ["JavaScript", "Firebase", "Firestore", "Responsive UI"],
    url: "https://github.com/iot-ahmad/dalil",
  },
  {
    id: "cnc-plotter",
    name: "CNC Ink-Pen Plotter",
    tag: "Mechatronics & Motion Control",
    year: "2025",
    highlight: "BAU Science Day Showcase",
    description:
      "Co-built a functional XY-axis stepper-motor CNC vector drawing machine using an ink pen as the output tool, and presented the mechanical & motion-control architecture at BAU Annual Science Day.",
    stack: ["CNC", "Stepper Motors", "XY Mechanics", "Embedded"],
  },
  {
    id: "nashmi-zamrat",
    name: "NashmiGames & Zamrat",
    tag: "Multiplayer & Original Arcade",
    year: "2026",
    description:
      "Full-stack TypeScript multiplayer game API (Zamrat) alongside an original browser arcade featuring Mansaf Quest, Neon Core Defender, and Chicken Crossy Road.",
    stack: ["TypeScript", "React", "Node.js", "HTML5 Games"],
    url: "https://iot-ahmad.github.io/NashmiGames/",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  featured?: boolean;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "hcia-iot",
    title: "HCIA-IoT V3.0 Certification",
    issuer: "Huawei ICT Academy — IFCE",
    date: "May 2026 – May 2029",
    credentialId: "EBG20260503000067",
    skills: ["IoT Architecture", "Network Protocols", "Sensors & Actuators"],
    featured: true,
  },
  {
    id: "ncscjo-ctf",
    title: "Cyber Warriors Training (CTF)",
    issuer: "National Cyber Security Center (NCSCJO)",
    date: "Sep 2024",
    skills: ["Cybersecurity", "CTF", "Security-First Mindset"],
  },
  {
    id: "ieee-python",
    title: "Python Programming Certification",
    issuer: "IEEE Robotics and Automation Society",
    date: "Aug 2025",
    skills: ["Python", "Scripting", "Automation"],
  },
  {
    id: "ieee-rpi",
    title: "Raspberry Pi Embedded Workshop",
    issuer: "IEEE Robotics and Automation Society",
    date: "Feb 2025",
    skills: ["Raspberry Pi", "Embedded Systems", "Linux Hardware"],
  },
  {
    id: "nahno",
    title: "Verified Youth & Community Recognition",
    issuer: "Nahno Platform (منصة نحن)",
    date: "Verified",
    skills: ["Leadership", "Community Impact", "Teamwork"],
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  type: string;
  summary: string;
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full-Stack Web Developer",
    org: "psyai.wellbeing",
    period: "Jun 2026 – Present",
    type: "Apprenticeship · Remote",
    summary:
      "Developing full-stack web features, modern responsive frontend interfaces, and Node.js backend workflows for digital wellbeing products.",
    tags: ["JavaScript", "Node.js", "HTML5", "CSS", "Frontend"],
  },
  {
    role: "Founder, Project Lead & Technical Developer",
    org: "IOT365",
    period: "Apr 2026 – Present",
    type: "Self-Employed · Jordan",
    summary:
      "Leading architecture and engineering for an end-to-end IoT cloud platform connecting ESP32 microcontrollers via Wi-Fi & MQTT, with SSD1306 OLED diagnostics and real-time dashboards. Showcased at AI Expo.",
    tags: ["ESP32", "MQTT", "React", "TypeScript", "OLED"],
  },
  {
    role: "Front-End Developer — Multi-Game Platform",
    org: "ZENITHGAMES",
    period: "Mar 2026 – Present",
    type: "Freelance · Custom Domain",
    summary:
      "Engineered and launched a 25+ browser games platform on zenithgames.me, blending custom JavaScript games built from scratch with a fluid React UI.",
    tags: ["React", "JavaScript", "HTML5", "CSS3"],
  },
  {
    role: "B.Sc. in IoT Engineering",
    org: "Al-Balqa Applied University (BAU)",
    period: "2022 – 2027",
    type: "Al-Huson University College · Dean's Honor",
    summary:
      "Focused on embedded systems programming, OOP, C++, Java, and connected hardware architecture. Honored by the College Dean and placed 11th Tied (Online) at NASA Space Apps Irbid 2026.",
    tags: ["IoT Engineering", "Embedded C++", "Java", "OOP"],
  },
];

export interface Capability {
  title: string;
  description: string;
}

export const CAPABILITIES: Capability[] = [
  {
    title: "IoT & Embedded Systems",
    description:
      "Architecting ESP32 & Raspberry Pi firmware, Wi-Fi/MQTT telemetry pipelines, Wokwi simulations, and SSD1306 OLED hardware interfaces.",
  },
  {
    title: "Full-Stack Web Development",
    description:
      "Building responsive React, TypeScript, Node.js, Express, and Firebase web applications paired with interactive 3D WebGL experiences.",
  },
  {
    title: "AI & Voice Automation",
    description:
      "Integrating LLaMA / Groq Whisper voice pipelines, Python Flask backends, and intelligent automation into hardware and software products.",
  },
  {
    title: "Hardware & Security-First",
    description:
      "Prototyping electronic circuits and CNC mechanics with HCIA-IoT networking foundations and a Cyber Warriors CTF security mindset.",
  },
];

export const STATS = [
  { value: "26", suffix: "", label: "Public repositories" },
  { value: "05", suffix: "", label: "Certifications" },
  { value: "12", suffix: "+", label: "Stacks & protocols" },
];

export const NAV = [
  { label: "Works", href: "#works" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About", href: "#about" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];
