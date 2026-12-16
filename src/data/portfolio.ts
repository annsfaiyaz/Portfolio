export const site = {
  name: "Veluee",
  domain: "https://veluee.com",
  email: "hello@veluee.com",
  title: "AI engineer & creative developer",
  description:
    "AI engineer and creative developer building intelligent systems and thoughtful digital experiences at the intersection of engineering and design.",
  availability: "Available for select projects",
  location: "Based on Earth. Working everywhere.",
  intro:
    "I’m an independent designer & creative developer turning complex ideas into thoughtful digital experiences. A little strategy. A lot of soul.",
  about:
    "A curious mind. A thoughtful maker. I work at the intersection of design and technology, helping ambitious people turn a good idea into something that feels unmistakably theirs.",
  philosophy:
    "I believe the best work balances clarity with character. It should make life a little easier, and leave you feeling something along the way.",
  portrait:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=900&q=85",
  navigation: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Playground", href: "/#playground" },
  ],
  socials: [
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};
export const filters = [
  "All work",
  "Digital design",
  "Branding",
  "Development",
] as const;
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  year: string;
  visual: "forma" | "aura" | "offscript" | "terrain";
  description: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
};
export const projects: Project[] = [
  {
    slug: "forma",
    title: "Forma",
    subtitle: "A calmer way to manage your money.",
    category: "Digital design",
    tags: ["Product design", "Fintech"],
    year: "2026",
    visual: "forma",
    description:
      "Making personal finance feel a little more personal. A thoughtful digital banking concept built around clarity, confidence, and everyday rituals.",
    challenge:
      "Banking tools often overwhelm people with charts and choices. This self-initiated concept asks how a financial product can make the next step feel simple.",
    approach:
      "I mapped everyday money journeys, explored a focused information architecture, and built a warm, accessible component system. Small moments of reassurance make the experience feel human.",
    outcome:
      "An interactive product concept with an approachable dashboard, purposeful spending insights, and a cohesive visual language across web and mobile.",
    deliverables: [
      "Product strategy",
      "UX & UI design",
      "Design system",
      "Interactive prototype",
    ],
  },
  {
    slug: "aura-studio",
    title: "Aura Studio",
    subtitle: "Objects that make room for living.",
    category: "Branding",
    tags: ["Brand identity", "E-commerce"],
    year: "2026",
    visual: "aura",
    description:
      "A tactile identity and considered shopping experience for a fictional collection of everyday objects. A quiet celebration of form, material, and slow living.",
    challenge:
      "How can a new homeware brand feel distinct in a crowded category while letting the objects themselves do the talking?",
    approach:
      "An expressive serif wordmark, generous negative space, and an earthy art direction bring a sense of care to every touchpoint. The store puts material and story before the transaction.",
    outcome:
      "A complete concept identity and digital storefront spanning product discovery, editorial storytelling, packaging, and mobile commerce.",
    deliverables: [
      "Brand strategy",
      "Visual identity",
      "Art direction",
      "E-commerce design",
    ],
  },
  {
    slug: "offscript",
    title: "Offscript",
    subtitle: "A new home for independent voices.",
    category: "Development",
    tags: ["Web design", "Development"],
    year: "2025",
    visual: "offscript",
    description:
      "A bold editorial platform concept for people with something different to say. Built to get out of the way of a great story.",
    challenge:
      "Independent publishing deserves a reading experience as distinctive as the voices it represents, without compromising readability or speed.",
    approach:
      "I paired a typography-led grid with an expressive color system, then built reusable article and discovery components. Accessibility and content hierarchy informed every interaction.",
    outcome:
      "A responsive editorial prototype with a flexible publishing system, expressive story pages, and an identity that adapts to different voices.",
    deliverables: [
      "Web design",
      "Creative direction",
      "Front-end development",
      "Component library",
    ],
  },
  {
    slug: "terrain",
    title: "Terrain",
    subtitle: "Take the path a little less ordinary.",
    category: "Digital design",
    tags: ["Digital experience", "Travel"],
    year: "2025",
    visual: "terrain",
    description:
      "An immersive travel discovery concept that swaps endless listings for considered journeys, local stories, and a sense of possibility.",
    challenge:
      "Travel planning can start to feel like a task. This concept explores how discovery can become part of the adventure.",
    approach:
      "Landscape photography sets the pace, while a restrained interface makes space for editorial itineraries. A modular system supports destinations, guides, and saved journeys.",
    outcome:
      "A full visual concept for a travel discovery platform, from the first spark of inspiration to a thoughtfully planned itinerary.",
    deliverables: [
      "Experience strategy",
      "UI design",
      "Art direction",
      "Responsive prototype",
    ],
  },
];
export const services = [
  {
    title: "Digital experiences",
    description: "Useful, intuitive, and a pleasure to use.",
    items: "Product design · UX/UI · Design systems",
  },
  {
    title: "Distinctive identities",
    description: "Brands with a point of view and a personality.",
    items: "Visual identity · Art direction · Brand systems",
  },
  {
    title: "Websites with feeling",
    description: "From the first sketch to the final interaction.",
    items: "Web design · Creative development · Next.js",
  },
];
export const experience = [
  {
    role: "Independent designer",
    company: "Working with good people, everywhere",
    period: "2024 — Now",
    detail: "End-to-end identity and digital experiences for ambitious ideas.",
  },
  {
    role: "Senior product designer",
    company: "Sample Studio",
    period: "2022 — 2024",
    detail: "Led product discovery and built a shared design system.",
  },
  {
    role: "Digital designer",
    company: "Sample Creative Co.",
    period: "2020 — 2022",
    detail:
      "Crafted websites and visual identities across culture and commerce.",
  },
];
export const testimonials = [
  {
    quote:
      "That rare ability to take a half-formed idea and turn it into something that feels exactly right. Thoughtful from the first conversation to the final detail.",
    name: "Alex Morgan",
    role: "Founder, sample collaboration",
  },
  {
    quote:
      "A true creative partner. Every decision had a purpose, and the result had so much more personality than we could have imagined.",
    name: "Jamie Chen",
    role: "Creative lead, sample collaboration",
  },
];
export const playgroundItems = [
  { title: "A study in motion", kind: "Creative coding", visual: "motion" },
  {
    title: "Type, with a twist",
    kind: "Typography exploration",
    visual: "type",
  },
  {
    title: "Good things take shape",
    kind: "3D & material exploration",
    visual: "shape",
  },
];
export const sections = {
  work: true,
  about: true,
  services: true,
  experience: true,
  playground: true,
  testimonials: true,
  contact: true,
};
