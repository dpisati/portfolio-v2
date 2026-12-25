import type { Project } from "./projects";

const folder = "/images/projects/before-after/syncaida";
const screens = [
  { id: "roles", description: "Role editor and workspace permissions" },
  { id: "week", description: "Weekly schedule" },
  { id: "calendar", description: "Monthly calendar and source filters" },
];

// Captured with sample data on 31 Aug and 25 Dec 2026 builds.
export const syncaida = {
  slug: "syncaida",
  title: "Syncaida",
  tagline: "Making permissions and schedules easier to read",
  role: "Frontend Developer & UX Designer",
  timeframe: "Sep 2026 – Present",
  summary:
    "I design and build interfaces for Syncaida. My work includes a permission grid for workspace admins and a calendar where teams can review and reschedule work without leaving the week view.",
  coverImage: `${folder}/current-hover.webp`,
  accentColor: "#185DF5",
  url: "https://syncaida.com/",
  technologies: ["react", "typescript", "tailwind"],
  designTools: [],
  company: {
    industry: "SaaS · Business Management Software",
    about:
      "Syncaida brings projects, customer relationships, scheduling and business operations into one workspace. Each organisation controls which tools its team can access.",
  },
  overview:
    "Two everyday questions shaped my work on Syncaida. Can a project manager edit tasks without being able to delete them? Can a team member check a booking and move it without losing sight of the rest of the week? I worked on the React components behind both flows. The comparisons below use the same sample data in the August and December 2026 versions of the app.",
  objectives: [
    "Help admins compare access across modules before saving a role.",
    "Keep the surrounding schedule visible while people inspect or move an event.",
  ],
  contributions: [
    "Replaced a long list of individual permissions with a grid. Each row is a module, and each column shows one action: view, create, edit or delete.",
    "Added bulk controls so admins can grant a set of permissions and then adjust individual exceptions.",
    "Built calendar hover cards and worked on drag and resize interactions, including how to handle events that cannot be moved.",
  ],
  process: [
    {
      title: "Check the existing rules",
      description:
        "I wrote tests for permission combinations before changing the editor. They gave me a way to check that the new controls saved the same access rules.",
    },
    {
      title: "Build with shared components",
      description:
        "I used the same checkbox component for individual permissions and group controls, then tested how the grid responded when only some permissions were selected.",
    },
  ],
  challenges: [
    {
      challenge: "Some modules support only a subset of the actions in the grid.",
      solution:
        "I built each row from the available permissions. Bulk changes apply only to valid actions, so the editor cannot grant an unsupported permission.",
    },
    {
      challenge: "A calendar can mix meetings and tasks with different editing rules.",
      solution:
        "I made the event preview show its source and timing, and limited drag and resize actions to items the user can change.",
    },
  ],
  outcomes: [
    "Admins can compare access across modules in one table and review a role before saving it.",
    "Team members can check an event’s source, date and duration directly on the weekly schedule.",
  ],
  beforeAfter: screens.map(({ id, description }) => ({
    before: `${folder}/before-${id}.webp`,
    after: `${folder}/current-${id}.webp`,
    description,
  })),
  gallery: screens.map(({ id, description }) => ({
    src: `${folder}/current-${id}.webp`,
    alt: `Syncaida — ${description}`,
  })),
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
