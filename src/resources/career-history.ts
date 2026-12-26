import { syncaidaExperience } from "./syncaida";

// Transformed career history data adapted from legacy portfolio format
// Only the fields needed for the About page work.experiences section are mapped.
// Images here are not yet added because original data lacks sizing; adjust width/height if you later want to surface them in the UI.

export interface LegacyCareerEntry {
  year: string; // timeframe
  milestone: string;
  slug: string;
  company: string;
  title: string; // role
  description: string; // long description
  tools: string[];
  url?: string;
  color?: string;
  mainImg?: string;
  images?: string[];
  beforeAfter?: Array<{
    before: string;
    after: string;
    description: string;
  }>;
  marketingImgs?: string[];
}

// Original array pasted manually from user input (trimmed comments for clarity)
export const careerHistory: LegacyCareerEntry[] = [
  syncaidaExperience,
  {
    year: "Dec 2023 – Sep 2026",
    slug: "proworkflow",
    milestone: "I redesigned ProWorkflow’s interface for Nexus, keeping the familiar workflows people had relied on for years in Classic.",
    company: "ProWorkflow",
    title: "UX Designer and Frontend Developer",
    description:
      "I redesigned project planning for the move from ProWorkflow Classic to Nexus, taking the list, board and timeline from Figma to React.",
    tools: ["claude", "react", "typescript", "graphql", "material-ui", "tailwind", "playwright", "figma"],
    url: "https://proworkflow.com/",
    color: "#FF5733",
    mainImg: "/assets/images/proworkflow-main.png",
    images: [
      "/assets/images/proworkflow-1.png",
      "/assets/images/proworkflow-2.png",
      "/assets/images/proworkflow-3.png",
    ],
    beforeAfter: [
      {
        before: "/assets/images/before-after/proworkflow/PWF_B_01.png",
        after: "/assets/images/before-after/proworkflow/PWF_A_01.png",
        description: "Projects List Page",
      },
      {
        before: "/assets/images/before-after/proworkflow/PWF_B_02.png",
        after: "/assets/images/before-after/proworkflow/PWF_A_02.png",
        description: "Project Kanban Page",
      },
      {
        before: "/assets/images/before-after/proworkflow/PWF_B_03.png",
        after: "/assets/images/before-after/proworkflow/PWF_A_03.png",
        description: "Project Details Page",
      },
      {
        before: "/assets/images/before-after/proworkflow/PWF_B_04.png",
        after: "/assets/images/before-after/proworkflow/PWF_A_04.png",
        description: "Gantt Chart Module",
      },
    ],
    marketingImgs: [
      "/assets/images/mkt/proworkflow/File8.png",
      "/assets/images/mkt/proworkflow/File9.png",
      "/assets/images/mkt/proworkflow/File10.png",
      "/assets/images/mkt/proworkflow/File11.png",
      "/assets/images/mkt/proworkflow/File12.png",
      "/assets/images/mkt/proworkflow/File13.png",
      "/assets/images/mkt/proworkflow/File14.png",
      "/assets/images/mkt/proworkflow/File15.png",
      "/assets/images/mkt/proworkflow/File16.png",
      "/assets/images/mkt/proworkflow/File17.png",
      "/assets/images/mkt/proworkflow/File18.png",
      "/assets/images/mkt/proworkflow/File19.png",
      "/assets/images/mkt/proworkflow/File20.png",
      "/assets/images/mkt/proworkflow/File21.png",
      "/assets/images/mkt/proworkflow/File22.png",
      "/assets/images/mkt/proworkflow/File23.png",
      "/assets/images/mkt/proworkflow/File23-2.png",
      "/assets/images/mkt/proworkflow/File24.jpg",
      "/assets/images/mkt/proworkflow/File25.jpg",
      "/assets/images/mkt/proworkflow/File26.jpg",
      "/assets/images/mkt/proworkflow/File27.jpg",
    ],
  },
  {
    slug: "urban-intelligence",
    milestone: "My full-stack work and UX design made risk data easier to explore and helped win our first customers.",
    year: "Mar 2023 - Dec 2023",
    company: "Urban Intelligence",
    title: "UI/UX Designer and Fullstack Developer",
    description:
      "I helped people explore local risks by bringing maps and charts together. I worked on the layouts in Figma, the shared components and the API behind them.",
    tools: [
      "react",
      "typescript",
      "material-ui",
      "emotion-css",
      "storybook",
      "jest",
      "node",
      "express",
      "postgres",
      "figma",
    ],
    url: "https://www.urbanintelligence.co.nz/",
    color: "#336791",
    mainImg: "/assets/images/ui-main.png",
    images: ["/assets/images/ui-1.png", "/assets/images/ui-2.png", "/assets/images/ui-3.png"],
    beforeAfter: [
      {
        before: "/assets/images/before-after/ui/01_B.png",
        after: "/assets/images/before-after/ui/01_A.png",
        description: "Hazard Details",
      },
      {
        before: "/assets/images/before-after/ui/02_B.png",
        after: "/assets/images/before-after/ui/02_A.png",
        description: "Property Accessibility",
      },
      {
        before: "/assets/images/before-after/ui/03_B.png",
        after: "/assets/images/before-after/ui/03_A.png",
        description: "Add Hazard Layer",
      },
      {
        before: "/assets/images/before-after/ui/04_B.png",
        after: "/assets/images/before-after/ui/04_A.png",
        description: "Add Asset Layer",
      },
    ],
    marketingImgs: [
      "/assets/images/mkt/ui/01.png",
      "/assets/images/mkt/ui/02.png",
      "/assets/images/mkt/ui/03.png",
      "/assets/images/mkt/ui/04.png",
      "/assets/images/mkt/ui/05.png",
      "/assets/images/mkt/ui/06.png",
    ],
  },
  {
    slug: "phocas",
    milestone: "I moved into a full-time frontend role on a large React application.",
    year: "Oct 2021 - Mar 2023",
    company: "Phocas Software",
    title: "Software Developer",
    description:
      "I built React dashboards and helped maintain micro-frontends for a business intelligence platform used by more than 30,000 people.",
    tools: ["react", "typescript", "redux", "material-ui", "emotion-css", "storybook", "jest"],
    url: "https://www.phocassoftware.com/",
    color: "#07b8d6",
    mainImg: "/assets/images/phocas-main.png",
    images: [
      "/assets/images/phocas-1.png",
      "/assets/images/phocas-2.png",
      "/assets/images/phocas-3.png",
    ],
  },
  {
    slug: "tripod-digital",
    milestone: "Freelancing gave me a chance to build an interface for people creating in AR.",
    year: "Mar 2021 - Sep 2021",
    company: "Tripod Digital",
    title: "Frontend Developer / UI/UX Designer",
    description:
      "I helped build Mixr, a tool for creating augmented reality experiences. I tried out the flow in Figma, then built the interface and connected it to Firebase.",
    tools: ["react", "typescript", "sass", "figma"],
    url: "https://tripod-digital.co.nz/",
    color: "#15aca3",
    mainImg: "/assets/images/tripod-digital-main.png",
    images: [
      "/assets/images/tripod-digital-1.png",
      "/assets/images/tripod-digital-2.png",
      "/assets/images/tripod-digital-3.png",
    ],
  },
  {
    slug: "motorly",
    milestone: "While still designing furniture, I\u00a0took on a freelance contract to try frontend work with a client.",
    year: "Mar 2021 - Sep 2021",
    company: "Motorly",
    title: "Frontend Developer / UI/UX Designer",
    description:
      "I worked on a simpler way to compare cars. I sketched the search journey in Figma and built the frontend so people could weigh up their options side by side.",
    tools: ["nextjs", "react", "css-modules", "firebase", "figma"],
    url: "https://www.motorly.co.nz/",
    color: "#FF0042",
    mainImg: "/assets/images/motorly-main.png",
    images: [
      "/assets/images/motorly-1.png",
      "/assets/images/motorly-2.png",
      "/assets/images/motorly-3.png",
    ],
  },
  {
    slug: "joinery-scene",
    milestone: "My first JavaScript algorithm solved a problem on the factory floor and changed my career.",
    year: "Jan 2016 - Oct 2021",
    company: "Joinery Scene",
    title: "Product Designer",
    description:
      "While designing furniture, I noticed the factory team had to retype every showroom order. I wrote a script that transferred the details from Excel into our 3D software.",
    tools: ["microvellum", "autocad", "excel", "photoshop", "javascript"],
    url: "https://www.joineryscene.co.nz/",
    color: "#ae9773",
    mainImg: "/assets/images/joinery-scene-main.png",
    images: [
      "/assets/images/joinery-scene-1.png",
      "/assets/images/joinery-scene-2.png",
      "/assets/images/joinery-scene-3.png",
    ],
  },
  {
    slug: "promob",
    milestone: "I moved from designing interiors to leading a team building design software.",
    year: "Aug 2012 - Dec 2015",
    company: "Promob",
    title: "Project Analyst",
    description:
      "I started as a designer and later led a team of eight building interior design software. I learned a lot from working with both the sales and production teams.",
    tools: ["photoshop", "autocad", "excel", "project"],
    url: "https://promob.com/",
    color: "#6038e8",
    mainImg: "/assets/images/promob-main.png",
    images: [
      "/assets/images/promob-1.png",
      "/assets/images/promob-2.png",
      "/assets/images/promob-3.png",
    ],
  },
  {
    slug: "intelligent-table",
    milestone: "I went from design intern to leading a furniture design team.",
    year: "Nov 2009 - May 2012",
    company: "Intelligent Table",
    title: "Product Designer",
    description:
      "I joined as an intern and later led the product design team. I worked with architects and the factory team to refine custom furniture designs in Autodesk Inventor.",
    tools: ["inventor", "photoshop", "autocad", "excel"],
    url: "https://www.intable.com.br/",
    color: "#f58634",
    mainImg: "/assets/images/promob-main.png",
    images: ["/assets/images/ui-1.png", "/assets/images/ui-2.png", "/assets/images/ui-3.png"],
  },
  {
    slug: "aecom",
    milestone: "I started my career as a drafting intern at AECOM.",
    year: "Nov 2008 - Dec 2009",
    company: "AECOM",
    title: "Drafter",
    description:
      "I worked with engineers and geologists to turn their ideas into technical drawings in AutoCAD.",
    tools: ["photoshop", "autocad"],
    url: "https://aecom.com/",
    color: "#000000",
    mainImg: "/assets/images/aecom-main.png",
    images: [
      "/assets/images/aecom-1.png",
      "/assets/images/aecom-2.png",
      "/assets/images/aecom-3.png",
    ],
  },
];

// Helper transform to match About.work.experiences structure
export const mappedCareerHistory = careerHistory.map((entry) => ({
  slug: entry.slug, // used to link to the /projects/[slug] case study when one exists
  company: entry.company,
  timeframe: entry.year,
  milestone: entry.milestone,
  role: entry.title,
  achievements: [entry.description], // Single long description as one achievement; can be split later
  tools: entry.tools,
  images: [], // Intentionally left empty; adapt if you want to surface images (need width/height ratios)
}));
