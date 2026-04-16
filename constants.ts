// Issa Toure — issatoure.com
// Portfolio built on ayush013/folio template (MIT License)

export const METADATA = {
  title: "Issa Toure | AI & Digital Transformation Expert",
  description:
    "Digital transformation expert and entrepreneur with 10+ years leading large-scale initiatives in Africa. Trained 44,000+ entrepreneurs across 8 countries for Meta, WFP, GIZ, and UN agencies.",
  siteUrl: "https://www.issatoure.com/",
};

export const MENULINKS = [
  { name: "Home", ref: "home" },
  { name: "Works", ref: "works" },
  { name: "Skills", ref: "skills" },
  { name: "Timeline", ref: "timeline" },
  { name: "Contact", ref: "contact" },
];

export const TYPED_STRINGS = [
  "I drive digital transformation in Africa",
  "I train entrepreneurs at scale",
  "I build AI-powered solutions",
  "I bridge tech and social impact",
];

export const EMAIL = "diguifils@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/issatoure/",
  github: "https://github.com/inssatoure",
  twitter: "https://twitter.com/issatoure",
  instagram: "https://www.instagram.com/issatoure/",
};

export interface IProject {
  name: string;
  image: string;
  blurImage: string;
  description: string;
  gradient: [string, string];
  url: string;
  tech: string[];
}

export const PROJECTS: IProject[] = [
  {
    name: "MetaBoost SMEs — West Africa",
    image: "/projects/metaboost.jpg",
    blurImage: "/projects/blur/metaboost-blur.jpg",
    description: "Trained 44,000 entrepreneurs across 8 West African countries on digital marketing & Meta tools.",
    gradient: ["#1877F2", "#0A5ED9"],
    url: "https://www.facebook.com/business",
    tech: ["meta", "ecommerce", "training"],
  },
  {
    name: "WFP — Digital Transformation (19 countries)",
    image: "/projects/wfp.jpg",
    blurImage: "/projects/blur/wfp-blur.jpg",
    description: "Implemented SCOPE/DAS digital solutions across 19 West & Central African countries for the World Food Programme.",
    gradient: ["#009EDB", "#00628A"],
    url: "https://www.wfp.org/",
    tech: ["digital-strategy", "change-management", "training"],
  },
  {
    name: "Théodore Monod Museum Digitalization",
    image: "/projects/museum.jpg",
    blurImage: "/projects/blur/museum-blur.jpg",
    description: "Led a consortium of 5 startups to digitalize the Théodore Monod Museum with AR/VR and 3D immersive content.",
    gradient: ["#8B5E3C", "#C4895A"],
    url: "https://www.ifan.ucad.sn/",
    tech: ["ar-vr", "3d", "project-management"],
  },
  {
    name: "GIZ Digipreneurs — Senegal",
    image: "/projects/giz.jpg",
    blurImage: "/projects/blur/giz-blur.jpg",
    description: "Coordinated the Digipreneurs program supporting 200+ Senegalese entrepreneurs in digital transformation.",
    gradient: ["#009B54", "#006B3A"],
    url: "https://www.giz.de/",
    tech: ["digital-strategy", "ecommerce", "training"],
  },
  {
    name: "NDI — Anti-Disinformation Task Force",
    image: "/projects/ndi.jpg",
    blurImage: "/projects/blur/ndi-blur.jpg",
    description: "Led the digital task force against disinformation during Senegal's 2024 Presidential Election. Directed a documentary on misinformation.",
    gradient: ["#002868", "#BF0A30"],
    url: "https://www.ndi.org/",
    tech: ["digital-strategy", "communication", "advocacy"],
  },
  {
    name: "Shemeans Business — Women Entrepreneurs",
    image: "/projects/shemeans.jpg",
    blurImage: "/projects/blur/shemeans-blur.jpg",
    description: "Trained 4,430 women entrepreneurs in Senegal on digital marketing and e-commerce via Meta & Sew Africa.",
    gradient: ["#E91E8C", "#A0125E"],
    url: "#",
    tech: ["meta", "ecommerce", "gender-inclusion"],
  },
  {
    name: "AMI & Mastercard — Boostpreneur",
    image: "/projects/ami.jpg",
    blurImage: "/projects/blur/ami-blur.jpg",
    description: "Coached 150 entrepreneurs across 4 Senegal regions. Impact: +40% revenue growth for trained companies.",
    gradient: ["#EB001B", "#F79E1B"],
    url: "https://www.africanmanagers.org/",
    tech: ["entrepreneurship", "coaching", "training"],
  },
  {
    name: "issatoure.com — Personal Portfolio",
    image: "/projects/portfolio.jpg",
    blurImage: "/projects/blur/portfolio-blur.jpg",
    description: "This portfolio — built with Next.js, GSAP animations, and Tailwind CSS.",
    gradient: ["#0F0F0F", "#2D2D2D"],
    url: "https://www.issatoure.com/",
    tech: ["next", "gsap", "tailwind"],
  },
];

export const SKILLS = {
  digitalStrategy: [
    "ai-business",
    "digital-transformation",
    "program-design",
    "ecommerce",
    "change-management",
  ],
  entrepreneurship: [
    "msme-support",
    "financial-inclusion",
    "stakeholder-engagement",
    "project-management",
    "coaching",
  ],
  technical: [
    "meta-tools",
    "ar-vr",
    "data-analysis",
    "lms",
    "no-code",
  ],
};

export enum Branch {
  LEFT = "leftSide",
  RIGHT = "rightSide",
}

export enum NodeTypes {
  CONVERGE = "converge",
  DIVERGE = "diverge",
  CHECKPOINT = "checkpoint",
}

export enum ItemSize {
  SMALL = "small",
  LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
  {
    type: NodeTypes.CHECKPOINT,
    title: "2024",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Azerty Agency — Digital Strategy Manager",
    size: ItemSize.SMALL,
    subtitle: "Led 120+ digital projects for Meta, GIZ, NDI, ONU, ADEPME, Orange. Managed 9 local + 5 remote collaborators.",
    image: "/timeline/azerty.svg",
    slideImage: "/timeline/azerty.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "NDI — Anti-Disinformation Task Force",
    size: ItemSize.SMALL,
    subtitle: "Led digital fight against disinformation during Senegal's 2024 Presidential Election. Director of documentary.",
    image: "/timeline/ndi.svg",
    slideImage: "/timeline/ndi.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2023",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "WFP — International Digital Consultant",
    size: ItemSize.SMALL,
    subtitle: "Implemented SCOPE/DAS digital solutions in 19 West & Central African countries for the World Food Programme.",
    image: "/timeline/wfp.svg",
    slideImage: "/timeline/wfp.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "AMI & Mastercard — National Coordinator",
    size: ItemSize.SMALL,
    subtitle: "Trained and coached 150 entrepreneurs across 4 regions of Senegal. Impact: +40% revenue growth.",
    image: "/timeline/ami.svg",
    slideImage: "/timeline/ami.jpg",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2022",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "GIZ — Digital Transformation Manager",
    size: ItemSize.SMALL,
    subtitle: "Ran Digipreneurs program, supporting 200+ Senegalese entrepreneurs in digital adoption.",
    image: "/timeline/giz.svg",
    slideImage: "/timeline/giz.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Museum Digitalization — Project Manager",
    size: ItemSize.SMALL,
    subtitle: "Consortium of 5 startups. €100,000 budget. Created AR/VR and 3D immersive content for Théodore Monod Museum.",
    image: "/timeline/museum.svg",
    slideImage: "/timeline/museum.jpg",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2019 – 2022",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Shemeans Business — Lead Trainer",
    size: ItemSize.SMALL,
    subtitle: "Trained 4,430 women entrepreneurs in Senegal in digital marketing and e-commerce (Meta & Sew Africa).",
    image: "/timeline/meta.svg",
    slideImage: "/timeline/shemeans.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2017 – 2022",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "MetaBoost SMEs — West Africa Lead Trainer",
    size: ItemSize.SMALL,
    subtitle: "Trained 44,000 entrepreneurs across 8 West African countries. 500+ workshops. +35% average sales increase.",
    image: "/timeline/meta.svg",
    slideImage: "/timeline/metaboost.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2015",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Started journey in Digital & Entrepreneurship",
    size: ItemSize.SMALL,
    subtitle: "International Digital Marketing Associate (Meta). Master 2 Political Sciences — Cheikh Anta Diop University.",
    image: "/timeline/ucad.svg",
    slideImage: "/timeline/ucad.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
  type: NodeTypes.CHECKPOINT;
  title: string;
  subtitle?: string;
  size: ItemSize;
  image?: string;
  slideImage?: string;
  shouldDrawLine: boolean;
  alignment: Branch;
}

export interface BranchNode {
  type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

export const GTAG = "G-XXXXXXXXXX"; // Replace with your Google Analytics ID
