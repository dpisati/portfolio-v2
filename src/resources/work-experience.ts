import { syncaidaExperience } from "./syncaida";

export interface BeforeAfterEntry {
  sidebarDetail?: boolean;
  before: string;
  after: string;
  description: string;
}
export interface CareerHistoryEntry {
  year: string;
  slug: string;
  company: string;
  title: string;
  description: string;
  tools: string[];
  url?: string;
  color: string;
  mainImg: string;
  images?: string[];
  beforeAfter?: BeforeAfterEntry[];
  marketingImgs?: string[];
}

export const careerHistory: CareerHistoryEntry[] = [
  syncaidaExperience,
  {
    year: "Dec 2023 – Sep 2026",
    slug: "proworkflow",
    company: "ProWorkflow",
    title: "UX Designer and Frontend Developer",
    description:
      "I worked with the ProWorkflow team on the everyday details of planning projects, tracking time and sending invoices. We tried ideas in Figma, then I helped bring them to life in React.",
    tools: ["claude", "react", "typescript", "graphql", "material-ui", "tailwind", "playwright", "figma"],
    url: "https://proworkflow.com/",
    color: "#FF5733",
    mainImg: "/images/projects/proworkflow-main.png",
    images: [
      "/images/projects/proworkflow-1.png",
      "/images/projects/proworkflow-2.png",
      "/images/projects/proworkflow-3.png",
    ],
    beforeAfter: [
      {
        before: "/images/projects/before-after/proworkflow/PWF_B_01.png",
        after: "/images/projects/before-after/proworkflow/PWF_A_01.png",
        description: "Projects List Page",
      },
      {
        before: "/images/projects/before-after/proworkflow/PWF_B_02.png",
        after: "/images/projects/before-after/proworkflow/PWF_A_02.png",
        description: "Project Kanban Page",
      },
      {
        before: "/images/projects/before-after/proworkflow/PWF_B_03.png",
        after: "/images/projects/before-after/proworkflow/PWF_A_03.png",
        description: "Project Details Page",
      },
      {
        before: "/images/projects/before-after/proworkflow/PWF_B_04.png",
        after: "/images/projects/before-after/proworkflow/PWF_A_04.png",
        description: "Gantt Chart Module",
      },
    ],
    marketingImgs: [
      "/images/projects/mkt/proworkflow/File8.png",
      "/images/projects/mkt/proworkflow/File9.png",
      "/images/projects/mkt/proworkflow/File10.png",
      "/images/projects/mkt/proworkflow/File11.png",
      "/images/projects/mkt/proworkflow/File12.png",
      "/images/projects/mkt/proworkflow/File13.png",
      "/images/projects/mkt/proworkflow/File14.png",
      "/images/projects/mkt/proworkflow/File15.png",
      "/images/projects/mkt/proworkflow/File16.png",
      "/images/projects/mkt/proworkflow/File17.png",
      "/images/projects/mkt/proworkflow/File18.png",
      "/images/projects/mkt/proworkflow/File19.png",
      "/images/projects/mkt/proworkflow/File20.png",
      "/images/projects/mkt/proworkflow/File21.png",
      "/images/projects/mkt/proworkflow/File22.png",
      "/images/projects/mkt/proworkflow/File23.png",
      "/images/projects/mkt/proworkflow/File23-2.png",
      "/images/projects/mkt/proworkflow/File24.jpg",
      "/images/projects/mkt/proworkflow/File25.jpg",
      "/images/projects/mkt/proworkflow/File26.jpg",
      "/images/projects/mkt/proworkflow/File27.jpg",
    ],
  },
  {
    slug: "urban-intelligence",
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
    mainImg: "/images/projects/ui-main.png",
    images: ["/images/projects/ui-1.png", "/images/projects/ui-2.png", "/images/projects/ui-3.png"],
    beforeAfter: [
      {
        before: "/images/projects/before-after/ui/01_B.png",
        after: "/images/projects/before-after/ui/01_A.png",
        description: "Hazard Details",
      },
      {
        before: "/images/projects/before-after/ui/02_B.png",
        after: "/images/projects/before-after/ui/02_A.png",
        description: "Property Accessibility",
      },
      {
        before: "/images/projects/before-after/ui/03_B.png",
        after: "/images/projects/before-after/ui/03_A.png",
        description: "Add Hazard Layer",
      },
      {
        before: "/images/projects/before-after/ui/04_B.png",
        after: "/images/projects/before-after/ui/04_A.png",
        description: "Add Asset Layer",
      },
    ],
    marketingImgs: [
      "/images/projects/mkt/ui/01.png",
      "/images/projects/mkt/ui/02.png",
      "/images/projects/mkt/ui/03.png",
      "/images/projects/mkt/ui/04.png",
      "/images/projects/mkt/ui/05.png",
      "/images/projects/mkt/ui/06.png",
    ],
  },
  {
    slug: "phocas",
    year: "Oct 2021 - Mar 2023",
    company: "Phocas Software",
    title: "Software Developer",
    description:
      "I worked with the team on dashboards for people making sense of business data. I enjoyed figuring out which details belonged in a chart and which could wait for a closer look.",
    tools: ["react", "typescript", "redux", "material-ui", "emotion-css", "storybook", "jest"],
    url: "https://www.phocassoftware.com/",
    color: "#07b8d6",
    mainImg: "/images/projects/phocas-main.png",
    images: [
      "/images/projects/phocas-1.png",
      "/images/projects/phocas-2.png",
      "/images/projects/phocas-3.png",
    ],
  },
  {
    slug: "tripod-digital",
    year: "Mar 2021 - Sep 2021",
    company: "Tripod Digital",
    title: "Frontend Developer / UI/UX Designer",
    description:
      "I helped build Mixr, a tool for creating augmented reality experiences. I tried out the flow in Figma, then built the interface and connected it to Firebase.",
    tools: ["react", "typescript", "sass", "figma"],
    url: "https://tripod-digital.co.nz/",
    color: "#15aca3",
    mainImg: "/images/projects/mixr.png",
    images: [
      // "/images/projects/tripod-digital-1.png",
      // "/images/projects/tripod-digital-2.png",
      // "/images/projects/tripod-digital-3.png",
    ],
  },
  {
    slug: "motorly",
    year: "Mar 2021 - Sep 2021",
    company: "Motorly",
    title: "Frontend Developer / UI/UX Designer",
    description:
      "I worked on a simpler way to compare cars. I sketched the search journey in Figma and built the frontend so people could weigh up their options side by side.",
    tools: ["nextjs", "react", "css-modules", "firebase", "figma"],
    url: "https://www.motorly.co.nz/",
    color: "#FF0042",
    mainImg: "/images/projects/motorly.png",
    images: [
      // "/images/projects/motorly-1.png",
      // "/images/projects/motorly-2.png",
      // "/images/projects/motorly-3.png",
    ],
  },
];

// Backwards compatibility export (simplified list for existing components)
export const workExperience = careerHistory.map((ch) => ({
  slug: ch.slug,
  title: ch.company,
  slogan: ch.title,
  img: ch.mainImg,
  color: ch.color,
}));
