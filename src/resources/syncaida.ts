import type { Project } from "./projects";

const folder = "/images/projects/before-after/syncaida";
// August baseline and December develop, except the Outlook-style inbox
// captured from feature/email-epic. All screens use sample data.
const screens = [
  { id: "nav", description: "Sidebar navigation" },
  { id: "workboard-table", description: "Workboard table" },
  { id: "task", description: "Task details and rich text editing" },
  { id: "email", description: "Email inbox and Outlook-style reading pane" },
  { id: "builder", description: "Email campaign builder" },
];

export const syncaida = {
  slug: "syncaida",
  title: "Syncaida",
  tagline: "UX design and frontend development with an AI-first workflow",
  role: "UX Designer & Frontend Developer",
  timeframe: "Sep 2026 – Present",
  summary:
    "I design new features and improve existing workflows across Syncaida. I work with AI agents to implement and test changes, then try them in the app and refine how they feel.",
  coverImage: "/images/projects/syncaida-now.webp",
  fullBleedCover: true,
  laptopPreview: true,
  accentColor: "#6BDECD",
  url: "https://syncaida.com/now",
  technologies: [
    "claude",
    "codex",
    "react",
    "typescript",
    "tailwind",
    "graphql",
    "go",
    "python",
    "docker",
  ],
  designTools: [],
  company: {
    industry: "SaaS · Business Management Software",
    about:
      "Syncaida brings email, scheduling, projects, inventory and production into one workspace. A team can turn a customer email into a task, schedule the work and track the resulting order.",
  },
  overview:
    "At Syncaida, AI agents write all the frontend code for my features. I define the layouts and interactions, coordinate Claude and Codex, and review the result across the app. A key challenge is keeping the context of a customer request visible as it moves between teams.",
  objectives: [
    "Keep the information people need in view as they move between tasks, messages and orders.",
    "Give similar actions a consistent place across tables, calendars and visual editors.",
  ],
  contributions: [
    "I design how people find and use tools across the product. For example, I redesigned the sidebar so teams could organise modules around their work and reach search and settings more easily.",
    "I work out which details to show first and how the controls should fit when space is tight.",
    "I look after the AI harness. That means setting up the instructions, tools and checks for each agent and planning how their changes fit together.",
    "I try the changes in the app and work through anything that feels awkward, even when the code passes its checks.",
  ],
  process: [
    {
      title: "Start with the task",
      description:
        "I start by identifying what gets in the way of a task. In the inbox, for example, opening a message used to cover the list. I wanted people to read a message and move straight to the next one, so I designed an Outlook-style reading pane alongside the list.",
    },
    {
      title: "Working with agents",
      description:
        "I show the agents how the screen should behave. They help me save time on repetitive work like wiring up controls, updating related components and writing tests.",
    },
    {
      title: "Review the result in context",
      description:
        "I check how the interface handles everyday tasks. Can I still see the selected message? Do long product names crowd out stock levels? Can I change a form field and see the result immediately?",
    },
  ],
  challenges: [
    {
      challenge:
        "I had to rethink my workflow when I joined Syncaida. It was my first time working at a company built around AI. Claude and Codex could write code faster than I could, but when several agents worked in parallel, I needed a way to keep their work consistent with the experience I had in mind.",
      solution:
        "My years in UX and frontend development helped here. I mapped the flow, chose which components to reuse and gave each agent one part of the work. Then I tested the whole feature in the browser. In the inbox, for example, I wanted people to be able to read a message, create a task and move on without losing their place in the list.",
    },
    {
      challenge:
        "Tables need to show different kinds of information without making people relearn the controls on each screen.",
      solution:
        "I kept search and filters in the same place and made columns resizable, reorderable and pinnable. A planner can pin a task name while comparing dates across boards. The trade-off was giving people control over a dense table without making a first-time user configure it just to read a task.",
    },
  ],
  outcomes: [
    "Existing customers shared positive feedback on the redesign, and the updated product helped the team win new business.",
    "The task drawer brings the description, assignments and due date together. Teams can use headings, lists and links to make long briefs easier to scan.",
    "The new inbox keeps the message list visible while a reader opens an email, creates a task or schedules a meeting.",
    "The form and email builders put editing controls alongside the live design, so people can see the effect of a change as they make it.",
  ],
  comparisonNote:
    "These comparisons show the August and December 2026 versions of Syncaida with fictional data. The inbox shows a preview of the Outlook-style layout from my local development branch.",
  beforeAfter: screens.map(({ id, description }) => ({
    before: `${folder}/before-${id}.webp`,
    after: `${folder}/current-${id}.webp`,
    description,
    ...(id === "nav" && { sidebarDetail: true }),
  })),
  galleryIntro:
    "I also helped redesign Syncaida’s marketing site. I reworked the layout and built sections that show what the product does, from turning a conversation into a task to keeping an eye on a tank level. I paid particular attention to the controls, so visitors could try the demo and explore pricing at their own pace.",
  gallery: [
    {
      src: "/images/projects/syncaida/conversations.webp",
      alt: "Syncaida Now — Turn conversations into the next step",
    },
    {
      src: "/images/projects/syncaida/tools.webp",
      alt: "Your tools. Working together. Syncaida integrations",
    },
    {
      src: "/images/projects/syncaida/liquid.webp",
      aspectRatio: "117 / 100",
      alt: "Connected equipment — Liquid level monitoring",
    },
    {
      src: "/images/projects/syncaida/pricing.webp",
      aspectRatio: "117 / 100",
      alt: "Syncaida pricing calculator",
    },
  ],
} satisfies Project;

export const syncaidaExperience = {
  slug: syncaida.slug,
  company: syncaida.title,
  title: syncaida.role,
  year: syncaida.timeframe,
  milestone: "I now guide AI agents as I take designs from an idea to a working feature.",
  description: syncaida.summary,
  tools: syncaida.technologies,
  url: syncaida.url,
  color: syncaida.accentColor,
  mainImg: syncaida.coverImage,
  images: syncaida.gallery.map(({ src }) => src),
  beforeAfter: syncaida.beforeAfter,
};
