import type { Project } from "./projects";

const folder = "/images/projects/before-after/syncaida";
// August baseline and December develop, except the Outlook-style inbox
// captured from feature/email-epic. All screens use sample data.
const screens = [
  { id: "nav", description: "Sidebar navigation" },
  { id: "board", description: "Workboard table" },
  { id: "task", description: "Task details and rich text editing" },
  { id: "email", description: "Email inbox and Outlook-style reading pane" },
  { id: "inventory", description: "Inventory table" },
  { id: "month", description: "Monthly calendar and event preview" },
  { id: "forms", description: "Form builder" },
  { id: "builder", description: "Email campaign builder" },
];

export const syncaida = {
  slug: "syncaida",
  title: "Syncaida",
  tagline: "UX design and frontend development with an AI-first workflow",
  role: "UX Designer & Frontend Developer",
  timeframe: "Sep 2026 – Present",
  summary:
    "Joining an AI-first team at Syncaida changed how I work. I sketch the flow, guide several Claude and Codex agents as they write the code, then try each screen myself.",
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
    "At Syncaida, I use an AI-first workflow. Anthropic’s Claude and OpenAI’s Codex write all the frontend code for my work. I own the UX and the implementation, from deciding which actions belong on a screen to reviewing how the finished interface behaves.",
  objectives: [
    "Keep the information people need in view as they move between tasks, messages and orders.",
    "Give similar actions a consistent place across tables, calendars and visual editors.",
  ],
  contributions: [
    "I redesigned the sidebar to put search beside the everyday tools, bring settings into view and let people organise modules around their work.",
    "I design the layout, hierarchy and UI elements for each workflow, including how controls behave when content changes or space is tight.",
    "I manage the AI harness, the instructions, tools and checks that guide each agent. I divide the implementation into tasks and coordinate changes to shared components.",
    "I review every UI change in the running app, check the generated code and direct revisions until the interaction matches the design.",
  ],
  process: [
    {
      title: "Start with the task",
      description:
        "In the inbox, opening a message used to cover the list. I wanted people to read a message and move straight to the next one, so I designed an Outlook-style reading pane alongside the list.",
    },
    {
      title: "Direct the implementation",
      description:
        "I specify the layout and interaction rules. Claude and Codex handle repetitive, time-consuming implementation work such as connecting controls, updating related components and writing tests.",
    },
    {
      title: "Review the result in context",
      description:
        "I check details that are easy to miss in a code review. Can I still see the selected message? Do long product names crowd out stock levels? Can I change a form field and see the result immediately?",
    },
  ],
  challenges: [
    {
      challenge:
        "I had to rethink my workflow when I joined Syncaida. It was my first time working at a company built around AI. Claude and Codex could write code faster than I could, but when several agents worked in parallel, I needed a way to keep their work consistent with the experience I had in mind.",
      solution:
        "I brought my UX and frontend experience together. I mapped the flow, chose the components to reuse and gave each agent a specific part of the implementation. Then I reviewed the code and walked through the whole feature in the browser. In the inbox, for example, I wanted people to be able to read a message, create a task and move on without losing their place in the list.",
    },
    {
      challenge:
        "Tables need to show different kinds of information without making people relearn the controls on each screen.",
      solution:
        "I kept search, filters and column controls in familiar positions while giving task status, stock levels and delivery dates different priorities in each table.",
    },
  ],
  outcomes: [
    "The task drawer brings the description, assignments and due date together. Teams can use headings, lists and links to make long briefs easier to scan.",
    "The new inbox keeps the message list visible while a reader opens an email, creates a task or schedules a meeting.",
    "The form and email builders put editing controls alongside the live design, so people can see the effect of a change as they make it.",
  ],
  comparisonNote:
    "These comparisons show the August and December 2026 versions of Syncaida with fictional data. The inbox shows a preview of the Outlook-style layout from my local development branch.",
  beforeAfter: screens
    .filter(({ id }) => !["inventory", "month", "forms"].includes(id))
    .map(({ id, description }) => ({
      before: `${folder}/before-${id}.webp`,
      after: `${folder}/current-${id}.webp`,
      description,
      ...(id === "nav" && { sidebarDetail: true }),
    })),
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
      alt: "Connected equipment — Liquid level monitoring",
    },
    {
      src: "/images/projects/syncaida/pricing.webp",
      alt: "Syncaida pricing calculator",
    },
    ...screens
      .filter(({ id }) => id !== "nav")
      .map(({ id, description }) => ({
        src: `${folder}/current-${id}.webp`,
        alt: `Syncaida — ${description}`,
      })),
    { src: `${folder}/current-production.webp`, alt: "Production orders table" },
  ],
} satisfies Project;

export const syncaidaExperience = {
  slug: syncaida.slug,
  company: syncaida.title,
  title: syncaida.role,
  year: syncaida.timeframe,
  description: syncaida.summary,
  tools: syncaida.technologies,
  url: syncaida.url,
  color: syncaida.accentColor,
  mainImg: syncaida.coverImage,
  images: syncaida.gallery.map(({ src }) => src),
  beforeAfter: syncaida.beforeAfter,
};
