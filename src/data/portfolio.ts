export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface ExperienceEntry {
  readonly id: string;
  readonly step: string;
  readonly organization: string;
  readonly kind: "Company" | "Independent";
  readonly role?: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
}

export interface ProfessionalHighlight {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
}

export const heroContent = {
  eyebrow: "Senior Flutter / Full-Stack Developer",
  heading: "Amarjeet Srivastava",
  introduction:
    "Senior Flutter and Full-Stack Developer with 4+ years of experience building cross-platform mobile applications, backend integrations, real-time WebRTC systems, and modern web interfaces.",
  experience: "4+ years",
  location: "Lucknow, Uttar Pradesh",
  primaryCta: {
    label: "View Projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact Me",
    href: "#contact",
  },
  githubLink: {
    label: "GitHub",
    href: "https://github.com/harshitAmar",
  },
  pubDevLink: {
    label: "pub.dev Packages",
    href: "#open-source",
  },
} as const;

export const aboutContent = {
  eyebrow: "About",
  title: "Mobile architecture, backend integration, and real-time systems",
  description:
    "4+ years of software development across Flutter, full-stack web services, and WebRTC communication.",
  paragraphs: [
    "With over 4 years of software development experience, I specialize in Flutter and Dart—architecting maintainable cross-platform mobile applications, reusable UI component libraries, and developer tooling built around structured state management.",
    "Alongside mobile engineering, I build full-stack web and backend solutions using Node.js, Express.js, MongoDB, Firebase, React, Next.js, and Tailwind CSS. Working across client applications and server APIs enables cohesive backend API integration, authentication flows, and consistent application architecture.",
    "My experience includes Firebase-backed systems and real-time communication with WebRTC, including work on a custom RTC engine. Across product companies and freelance work, I have delivered applications spanning audiobook streaming, commerce, online examination, real-time chat, billing, healthcare, dating, and enterprise procurement.",
  ],
  pillars: [
    {
      label: "Flutter & Dart Specialization",
      detail: "Modular mobile architecture, custom UI packages, and CLI scaffolding.",
    },
    {
      label: "Backend APIs & Full-Stack",
      detail: "Node.js, Express.js, MongoDB, Firebase, React, Next.js, and Tailwind CSS.",
    },
    {
      label: "Firebase & Custom WebRTC",
      detail: "Real-time data sync, messaging workflows, and custom RTC engine integration.",
    },
    {
      label: "Cross-Domain Delivery",
      detail: "Media streaming, commerce, testing, billing, healthcare, dating, and enterprise.",
    },
  ],
} as const;

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Cross-platform mobile engineering, UI component libraries, and architecture tooling.",
    items: ["Flutter", "Dart"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "API development, server-side business logic, authentication, and cloud services.",
    items: ["Node.js", "Express.js", "Firebase"],
  },
  {
    id: "web",
    title: "Web Development",
    description: "Responsive, accessible web interfaces structured with modular design tokens.",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "database",
    title: "Database",
    description: "Document data modeling and persistence for full-stack application backends.",
    items: ["MongoDB"],
  },
  {
    id: "realtime",
    title: "Real-time Communication",
    description: "Peer-to-peer media transport, signaling, and custom RTC engine workflows.",
    items: ["WebRTC"],
  },
] as const;

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "zebralearn",
    step: "01",
    organization: "Zebralearn Pvt Ltd",
    kind: "Company",
    summary:
      "Worked on the Zebralearn app v4.0 and audiobook streaming features using Flutter.",
    deliverables: ["Zebralearn app v4.0", "Audiobook streaming", "Flutter"],
  },
  {
    id: "papayacoders",
    step: "02",
    organization: "Papayacoders Pvt Ltd",
    kind: "Company",
    role: "Junior to Senior Flutter Developer",
    summary:
      "Progressed from Junior to Senior Flutter Developer while building multi-platform mobile, web, and desktop applications.",
    deliverables: [
      "E-commerce & food delivery",
      "Online testing & chatting",
      "Billing software",
      "Websites",
      "Windows desktop software",
      "Voter management",
    ],
  },
  {
    id: "techdocklabs",
    step: "03",
    organization: "Techdocklabs Pvt Ltd",
    kind: "Company",
    summary:
      "Worked on consumer mobile products and real-time media infrastructure.",
    deliverables: ["Dating app", "Custom RTC engine", "Medical care application"],
  },
  {
    id: "freelance",
    step: "04",
    organization: "Freelance Development",
    kind: "Independent",
    summary:
      "Delivered independent mobile and community applications across communication, hiring, and society management.",
    deliverables: [
      "Konnect chatting app",
      "Filmi Jobs app",
      "Roha Society gated community app",
    ],
  },
] as const;

export const professionalHighlights: readonly ProfessionalHighlight[] = [
  {
    id: "audiobook-streaming",
    index: "01",
    title: "Audiobook Streaming",
    category: "Media & Audio",
    description:
      "Flutter audio playback and streaming experience built for audiobook delivery.",
  },
  {
    id: "ecommerce-food-delivery",
    index: "02",
    title: "E-Commerce & Food Delivery",
    category: "Commerce",
    description:
      "Catalog browsing, ordering flows, and delivery-oriented mobile applications.",
  },
  {
    id: "online-examination-testing",
    index: "03",
    title: "Online Examination & Testing",
    category: "EdTech",
    description:
      "Structured online assessment and examination workflows for learners.",
  },
  {
    id: "chat-communication",
    index: "04",
    title: "Chat & Communication Applications",
    category: "Messaging",
    description:
      "Interactive messaging experiences including the Konnect chatting app and real-time chat modules.",
  },
  {
    id: "billing-software",
    index: "05",
    title: "Billing Software",
    category: "Operations",
    description:
      "Operational billing and invoicing software built for business workflows.",
  },
  {
    id: "dating-applications",
    index: "06",
    title: "Dating Applications",
    category: "Social",
    description:
      "Mobile social matching and real-time user interaction experiences.",
  },
  {
    id: "medical-care-applications",
    index: "07",
    title: "Medical Care Applications",
    category: "Healthcare",
    description:
      "Mobile healthcare application work supporting medical care workflows.",
  },
  {
    id: "realtime-communication-rtc",
    index: "08",
    title: "Real-Time Communication & RTC",
    category: "WebRTC",
    description:
      "WebRTC communication pipelines and custom RTC engine engineering.",
  },
  {
    id: "procurement-enterprise",
    index: "09",
    title: "Procurement & Enterprise Applications",
    category: "Enterprise",
    description:
      "Enterprise workflow development including work on the ONGC procurement application.",
  },
] as const;

export const contactContent = {
  eyebrow: "Contact",
  title: "Start a conversation",
  description:
    "Available for discussions around Flutter mobile architecture, full-stack web engineering, and open-source collaboration.",
  primaryAction: {
    label: "Connect on GitHub",
    href: "https://github.com/harshitAmar",
  },
  secondaryAction: {
    label: "Explore pub.dev Packages",
    href: "#open-source",
  },
  note: "Direct email and dedicated contact channels will be added in an upcoming profile update.",
} as const;
