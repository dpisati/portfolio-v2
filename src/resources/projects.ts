import { roleSummaries } from "./role-summaries";
import { proworkflowIllustrations, urbanIllustrations } from "./galleryCredits";
import { syncaida } from "./syncaida";

// Case-study data for the /projects section.
//
// Each entry powers both the /projects listing card and the full
// /projects/[slug] case study page. Add a new project by appending an object
// to the `projects` array below — the listing and detail routes pick it up
// automatically. Tool ids reference `toolLookup` in ./tools.ts so they render
// with the matching brand colour and label.

export interface ProjectImage {
  sourceUrl?: string;
  sourceLabel?: string;
  featuredInGallery?: boolean;
  caption?: string;
  aspectRatio?: string;
  src: string;
  alt: string;
}

export interface BeforeAfter {
  sidebarDetail?: boolean;
  before: string;
  after: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface Project {
  personal?: boolean;
  slug: string;
  /** Display title, usually the company / product name. */
  title: string;
  /** One-line positioning statement shown under the title. */
  tagline: string;
  /** My role on the project. */
  role: string;
  /** Timeframe worked on the project. */
  timeframe: string;
  /** Short summary used on the listing card. */
  summary: string;
  /** Hero / listing cover image. */
  coverImage: string;
  fullBleedCover?: boolean;
  laptopPreview?: boolean;
  phonePreview?: { file: string; alt: string; width: number; height: number }[];
  comparisonNote?: string;
  /** Accent colour used for the cover backdrop. */
  accentColor: string;
  /** Link to the live product / company site. */
  url?: string;
  liveUrl?: string;
  /** Development technology ids (see tools.ts). */
  technologies: string[];
  /** Design tool ids (see tools.ts). */
  designTools: string[];
  /** Overview of the company behind the project. */
  company: {
    industry: string;
    about: string;
    notable?: string;
  };
  /** Project description and objectives. */
  overview: string;
  objectives: string[];
  /** My specific contributions and responsibilities. */
  contributions: string[];
  /** The design and development process (where applicable). */
  process?: ProcessStep[];
  /** Before and after comparisons. */
  beforeAfter?: BeforeAfter[];
  /** Gallery of designs, UI screens, mockups and other assets. */
  galleryIntro?: string;
  galleryPairs?: {
    title: string;
    caption: string;
    desktop: Pick<ProjectImage, "src" | "alt"> & { width: number; height: number };
    mobile: Pick<ProjectImage, "src" | "alt">;
  }[];
  gallery?: ProjectImage[];
  /** Challenges encountered and how they were solved. */
  challenges?: Challenge[];
  /** Outcomes, impact and key achievements. */
  outcomes?: string[];
}

export const projects: Project[] = [
  syncaida,
  {
    slug: "proworkflow",
    title: "ProWorkflow",
    tagline: "Helping teams keep track of projects, time and invoices",
    role: "UX Designer & Frontend Developer",
    timeframe: "Dec 2023 – Sep 2026",
    summary:
      roleSummaries.proworkflow,
    coverImage: "/images/projects/proworkflow-main.png",
    accentColor: "#FF5733",
    url: "https://proworkflow.com/",
    technologies: ["claude", "react", "typescript", "graphql", "material-ui", "tailwind", "playwright"],
    designTools: ["figma"],
    company: {
      industry: "SaaS · Project Management Software",
      about:
        "ProWorkflow brings project planning, time tracking, quotes and invoices together for teams working with clients.",
      notable:
        "People in more than 100 countries use ProWorkflow, often as part of their daily routine.",
    },
    overview:
      "ProWorkflow had been around for more than 15 years when we moved from Classic to Nexus. I wanted returning customers to find the tools they knew, even as we changed how the screens worked on desktop and mobile.",
    objectives: [
      "Keep familiar actions easy to find.",
      "Use the same patterns across the web and mobile apps.",
      "Check how the designs feel in a working browser.",
      "Make it easier to follow a single project in a busy list.",
    ],
    contributions: [
      "I worked with the team on the UX and made Figma prototypes we could discuss before building.",
      "I built React and TypeScript screens with the frontend team and connected them to the shared component library.",
      "I helped maintain the components shared across the apps.",
      "Examples of the views I redesigned include the project list, Kanban board, project details and Gantt chart.",
      "I wrote Playwright tests for the steps people rely on most.",
    ],
    process: [
      {
        title: "Learning the routines",
        description:
          "I followed a project through the existing screens, looking for places where it was easy to lose track of a task.",
      },
      {
        title: "Trying ideas together",
        description:
          "A clickable mockup gave us something specific to talk through. We could compare layouts and change direction while the ideas were still sketches.",
      },
      {
        title: "Working in React",
        description:
          "I carried the Figma layouts into shared React components and wrote Playwright tests for everyday flows. A change to a shared control could affect several views, so I checked the experience in the browser as well as the design file.",
      },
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
        after: "/images/projects/before-after/proworkflow/PWF_A_04-2.png",
        description: "Gantt Chart Module",
      },
    ],
    galleryIntro: proworkflowIllustrations,
    gallery: [
      { src: "/images/projects/mkt/proworkflow/File8.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File9.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File10.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File11.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File12.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File13.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File14.png", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File15.png", alt: "ProWorkflow interface design" },

      {
        src: "/images/projects/mkt/proworkflow/nexus-mobile.png",
        alt: "ProWorkflow mobile app design",
      },

      { src: "/images/projects/mkt/proworkflow/File24.jpg", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File25.jpg", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File26.jpg", alt: "ProWorkflow interface design" },
      { src: "/images/projects/mkt/proworkflow/File27.jpg", alt: "ProWorkflow interface design" },
    ],
    challenges: [
      {
        challenge:
          "How could we make the screens easier to read without asking regular users to learn their way around again?",
        solution:
          "We kept familiar navigation and actions in place and tried out changes to the layout in Figma first.",
      },
      {
        challenge:
          "A Gantt chart can get crowded quickly. It takes effort to follow the right row all the way across.",
        solution:
          "I used spacing and consistent colours to help the eye move from a task to its dates. We carried the same cues over to the board.",
      },
    ],
    outcomes: [
      "Customers who moved from Classic to Nexus told us the new experience was a big improvement.",
      "The web and mobile apps share a set of familiar controls.",
      "Teams can still plan work in a list, on a board or along a timeline.",
      "The Playwright tests give us a way to check everyday tasks when a shared component changes.",
    ],
  },
  {
    slug: "urban-intelligence",
    title: "Urban Intelligence",
    tagline: "Exploring local climate risks, one map layer at a time",
    role: "UI/UX Designer & Fullstack Developer",
    timeframe: "Mar 2023 – Dec 2023",
    summary:
      roleSummaries.urban,
    coverImage: "/images/projects/ui-main.png",
    accentColor: "#336791",
    url: "https://www.urbanintelligence.co.nz/",
    technologies: [
      "react",
      "typescript",
      "material-ui",
      "storybook",
      "jest",
      "node",
      "express",
      "postgres",
    ],
    designTools: ["figma"],
    company: {
      industry: "GovTech · Geospatial & Climate-Risk Analytics",
      about:
        "Urban Intelligence helps councils and planners explore how natural hazards could affect their communities.",
      notable:
        "The work grew out of research at the University of Canterbury.",
    },
    overview:
      "When you’re looking at a property, it helps to see what’s nearby while you read the numbers. I worked on bringing the map, the details panel and the charts closer together.",
    objectives: [
      "Keep the location visible while someone checks the details.",
      "Give the team a shared set of map controls.",
      "Keep labels, colours and symbols familiar across products.",
      "Make sure the right data reaches each view.",
    ],
    contributions: [
      "I worked through the requirements with the team and turned them into screens we could try.",
      "I sketched the layouts in Figma using the existing brand guidelines.",
      "I added interactive maps, layers and dashboards to the web apps.",
      "I built shared components and documented them in Storybook.",
      "I also worked on the REST API with Node, Express, Postgres and AWS.",
    ],
    process: [
      {
        title: "Starting with the map",
        description:
          "I used Figma to try different ways of fitting the information panel beside the map without losing sight of the property.",
      },
      {
        title: "Sharing the details",
        description:
          "I put working examples in Storybook so teammates could see how each control behaved before using it in another view.",
      },
      {
        title: "Connecting the data",
        description:
          "I worked on both the React views and the API that supplies the map data. That helped me follow a value from the database to the screen.",
      },
    ],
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
    galleryIntro: urbanIllustrations,
    gallery: [
      { src: "/images/projects/mkt/ui/01.png", alt: "Urban Intelligence interface design" },
      { src: "/images/projects/mkt/ui/02.png", alt: "Urban Intelligence interface design" },
      { src: "/images/projects/mkt/ui/03.png", alt: "Urban Intelligence interface design" },
      { src: "/images/projects/mkt/ui/04.png", alt: "Urban Intelligence interface design" },
      { src: "/images/projects/mkt/ui/05.png", alt: "Urban Intelligence interface design" },
      { src: "/images/projects/mkt/ui/06.png", alt: "Urban Intelligence interface design" },
    ],
    challenges: [
      {
        challenge:
          "Several layers can tell different stories about the same place. Showing them all at once makes the map hard to read.",
        solution:
          "I gave people a preview of each layer so they could decide what to add while keeping the map in view.",
      },
      {
        challenge: "How could we keep similar controls familiar as we worked on several products?",
        solution:
          "We used the same documented components and checked examples together in Storybook.",
      },
    ],
    outcomes: [
      "Planners can explore hazards and property access alongside the map.",
      "The team has a shared reference for the controls across products.",
      "Working on both sides of the API helped me understand which details the interface needed to show.",
    ],
  },
  {
    slug: "phocas",
    title: "Phocas Software",
    tagline: "Making business data easier to explore",
    role: "Software Developer",
    timeframe: "Oct 2021 – Mar 2023",
    summary:
      roleSummaries.phocas,
    coverImage: "/images/projects/phocas-main.png",
    accentColor: "#07b8d6",
    url: "https://www.phocassoftware.com/",
    technologies: [
      "react",
      "typescript",
      "redux",
      "material-ui",
      "emotion-css",
      "storybook",
      "jest",
    ],
    designTools: [],
    company: {
      industry: "SaaS · Business Intelligence & Analytics",
      about:
        "Phocas helps teams explore their business data through charts, dashboards and reports.",
      notable:
        "Its customers include people working in manufacturing, distribution and retail.",
    },
    overview:
      "A dashboard can be part of someone’s morning routine. At Phocas, I worked on keeping those screens familiar and responsive while different teams updated parts of the product independently.",
    objectives: [
      "Let teams release their part of the interface independently.",
      "Keep charts readable as the amount of data grows.",
      "Give designers and developers a chance to try changes together.",
      "Keep shared controls predictable across the product.",
    ],
    contributions: [
      "I helped maintain micro-frontends for a platform used by more than 30,000 people.",
      "I built charts and dashboards from the team’s designs.",
      "I worked with product owners, designers, developers and managers to plan each change.",
      "I added examples to Storybook and tests in Jest.",
    ],
    process: [
      {
        title: "Starting small",
        description:
          "We broke larger features into smaller pieces so we could look at one change together before moving on.",
      },
      {
        title: "Sharing components",
        description:
          "Different teams could ship their parts of the dashboard independently. I built reusable React components, documented their states in Storybook and added Jest tests. Designers could review the states in isolation, and other developers had a working example to start from.",
      },
      {
        title: "Working with larger datasets",
        description:
          "I worked on how the charts responded as the amount of data grew, looking for ways to keep them quick to use.",
      },
    ],
    galleryIntro: "These examples from Phocas Software’s documentation show how teams explore sales data. They illustrate the product and may differ from the version I worked on.",
    gallery: [
      {
        src: "/images/projects/phocas/sales-summary.png",
        alt: "Phocas sales dashboard with monthly trends and performance gauges",
        caption: "Tracking sales against budget",
        sourceUrl: "https://docs.phocassoftware.com/basics/dashboards/understand-the-dashboards-changes",
      },
      {
        src: "/images/projects/phocas/company-performance.png",
        alt: "Phocas company dashboard comparing sales by customer and product",
        caption: "Comparing customer and product groups",
        sourceUrl: "https://docs.phocassoftware.com/basics/dashboards/understand-the-dashboards-changes",
      },
      {
        src: "/images/projects/phocas/chart-settings.png",
        alt: "Phocas chart settings beside a stacked bar chart and sales grid",
        caption: "Turning a sales table into a chart",
        sourceUrl: "https://docs.phocassoftware.com/analytics/explore-your-data/see-your-data-in-a-chart",
      },
      {
        src: "/images/projects/phocas/conditional-formatting.png",
        alt: "Phocas table with colour rules for positive and negative variances",
        caption: "Highlighting changes in sales",
        sourceUrl: "https://docs.phocassoftware.com/analytics/customize-the-grid/apply-conditional-formatting",
      },
    ],
    outcomes: [
      "The charts became part of the dashboards people used in their daily work.",
      "Other teams could use the same components and see examples in Storybook.",
      "I learned how helpful it is to share a small change early when several teams work on the same screen.",
    ],
  },
  {
    slug: "tripod-digital",
    title: "Tripod Digital",
    tagline: "Helping people create augmented reality experiences with Mixr",
    role: "Frontend Developer & UX Designer",
    timeframe: "Mar 2021 – Sep 2021",
    summary:
      roleSummaries.tripod,
    coverImage: "/images/projects/mixr.png",
    accentColor: "#7D44A1",
    url: "https://tripod-digital.co.nz/",
    technologies: ["react", "typescript", "sass", "firebase"],
    designTools: ["figma"],
    company: {
      industry: "AR/VR · Immersive Experiences",
      about:
        "Tripod Digital builds augmented reality experiences and tools for people who want to create their own.",
    },
    overview:
      "The team wanted someone new to augmented reality to feel comfortable making a first project in a browser. I worked on the design and frontend, trying to make the next step clear along the way.",
    objectives: [
      "Give first-time creators a clear starting point.",
      "Make familiar controls work the same way at each step.",
      "Let the team try ideas in a prototype.",
      "Connect the editor to Firebase.",
    ],
    contributions: [
      "I designed the steps people follow to create an experience.",
      "I put the shared controls and layout patterns together in Figma.",
      "I made clickable prototypes to help the team talk through each feature.",
      "I built the React frontend and connected it to Firebase Cloud Functions.",
    ],
    process: [
      {
        title: "Sketching the journey",
        description:
          "I mapped the steps in Figma and looked for places where someone might need a little guidance.",
      },
      {
        title: "Trying the editor",
        description:
          "We used prototypes to walk through the editor together and decide which ideas to take further.",
      },
      {
        title: "Building the interface",
        description:
          "I carried the controls into React and connected the actions in the editor to Firebase.",
      },
    ],
    gallery: [
      { src: "/images/projects/mkt/mixr/mixr-0.png", alt: "Mixr AR experience creator interface" },
      { src: "/images/projects/mkt/mixr/mixr-1.png", alt: "Mixr AR experience creator interface" },
    ],
    outcomes: [
      "Mixr gave people a browser-based way to create an augmented reality experience.",
      "The team could demonstrate features and discuss changes using the prototypes.",
      "Working on the design and code let me revisit small decisions as I tried the editor myself.",
    ],
  },
  {
    slug: "motorly",
    title: "Motorly",
    tagline: "Giving people a way to compare cars side by side",
    role: "Frontend Developer & UX Designer",
    timeframe: "Mar 2021 – Sep 2021",
    summary:
      roleSummaries.motorly,
    coverImage: "/images/projects/motorly.png",
    accentColor: "#FF0042",
    url: "https://www.motorly.co.nz/",
    technologies: ["nextjs", "react", "css-modules", "firebase"],
    designTools: ["figma"],
    company: {
      industry: "Automotive · Online Marketplace",
      about:
        "Motorly helps people search for cars and compare their options.",
    },
    overview:
      "When you’re choosing between cars, it’s easy to forget which details belong to which one. I worked on keeping that information in familiar places from the first search through to the comparison.",
    objectives: [
      "Make it easy to move from a search to a comparison.",
      "Keep the same details in the same order across views.",
      "Make room for smaller screens.",
      "Use Next.js and Firebase to bring the vehicle data into the interface.",
    ],
    contributions: [
      "I mapped the search journey in Figma and designed the shared controls.",
      "I built the search results and comparison views.",
      "I used Next.js, React and CSS Modules for the layout and styling.",
      "I connected the screens to Firebase.",
    ],
    process: [
      {
        title: "From search to comparison",
        description:
          "I sketched the views together so I could check whether the same information was easy to find in both.",
      },
      {
        title: "Trying different layouts",
        description:
          "I built the layouts in React and adjusted the spacing as I tried them at different screen widths.",
      },
      {
        title: "Bringing in the details",
        description:
          "I connected both views to Firebase so people could follow a car from the results into a comparison.",
      },
    ],
    outcomes: [
      "People can search for a car and then look at their options side by side.",
      "Shared layouts keep the details in familiar places.",
      "The search and comparison views draw from the same vehicle data.",
    ],
    galleryIntro: "Motorly’s 2022 website featured this preview of the mobile sign-in screen.",
    gallery: [
      {
        src: "/images/projects/motorly-login.webp",
        alt: "Motorly mobile sign-in screen on a phone",
        caption: "Mobile sign-in preview",
        sourceUrl: "https://web.archive.org/web/20220122151916/https://www.motorly.co.nz/",
        sourceLabel: "Motorly archive",
      },
    ],
  },
  {
    slug: "mealmate",
    personal: true,
    title: "MealMate",
    tagline: "Set your diet and macro goals, then plan a week of meals that helps you stay on track. MealMate turns your plan into a shopping list and step-by-step meal prep.",
    timeframe: "Personal project",
    role: "UX design & frontend development",
    summary:
      "I built MealMate to plan a week around the food I actually eat. I can mix my own meals with recipe suggestions and take one shopping list to the supermarket.",
    coverImage: "/images/projects/mealmate/desktop/daily-plan.webp",
    phonePreview: [
      { file: "mobile/weekly-plan", alt: "Weekly meal calendar", width: 860, height: 1864 },
      { file: "mobile/daily-plan", alt: "Daily meals and nutrition totals", width: 860, height: 1864 },
      { file: "mobile/shopping", alt: "Combined shopping list", width: 780, height: 1800 },
    ],
    accentColor: "#143C31",
    url: "https://github.com/dpisati/macroprato",
    liveUrl: "https://meal.pisati.dev/about",
    technologies: ["nextjs", "react", "typescript", "css", "playwright"],
    designTools: [],
    company: {
      industry: "Personal project · Meal planning",
      about:
        "A recipe usually tells me what to buy for a fixed number of servings. I wanted to pick meals for different days, change the portions and get one shopping list that reflected those decisions.",
    },
    overview:
      "I wanted to answer a simple question before swapping lunch. What would that leave for dinner? On a laptop, the daily totals sit beside the meals. On a phone, the same colours connect each meal to the totals below it. I can switch between what I planned and what I ate.",
    objectives: [
      "Compare protein, fat and carbs against daily targets without opening each day.",
      "Fill a day or week using my diet, food preferences and favourites while keeping the meals I chose or already ate.",
      "Combine ingredients across the selected days for shopping and batch cooking.",
    ],
    contributions: [
      "I placed the date controls above the daily meal list so the nutrition summary can use the full height of the screen. In the weekly grid, I separated a quick hover preview from a pinned selection. Clicking a calorie total opens that day.",
      "I separated foods people enjoy from foods they avoid and allergies they report. Suggestions check known ingredients and recipe text, while meals already logged stay in place. The filter can’t verify product labels or cross-contact.",
      "I designed a meal editor that accepts several barcodes or manual entries. It checks saved products and a local catalogue before looking up unfamiliar codes. Changing the yield recalculates calories and macros per serving.",
      "I built shared controls for single and multiple selection. Settings takes its height from the General tab, so switching tabs keeps the header and actions in place. I tested the layout in English and Portuguese, from narrow phones to large monitors.",
    ],
    galleryIntro: "Follow a meal from the weekly plan to the shopping list. Each pair shows the desktop and phone experience. Select a screen to enlarge it.",
    galleryPairs: [
      {
        title: "Compare the week",
        caption: "I can highlight fruit across seven days and preview a recipe below the calendar. Each pie uses two shades to show progress toward the day’s targets. A tap reveals the amounts and percentages.",
        desktop: {
          src: "/images/projects/mealmate/desktop/weekly-viewport.webp",
          width: 1536,
          height: 860,
          alt: "Desktop · Weekly meal plan with today’s column outlined from the date to the calorie chart",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/weekly-macros.webp",
          alt: "Mobile · Thursday’s protein, fat and carbohydrate progress open above the weekly calorie totals",
        },
      },
      {
        title: "Plan the day",
        caption: "On desktop, the nutrition summary stays visible as I scroll through the meals. I gave each meal more room so the dish, serving and nutrition labels are easier to read together.",
        desktop: {
          src: "/images/projects/mealmate/desktop/daily-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Daily energy target and four meals with colour-coded macros",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/daily-plan.webp",
          alt: "Mobile · Four meals and the button to add an extra meal above the daily summary",
        },
      },
      {
        title: "Move or swap a meal",
        caption: "I can move lunch up or down the list, swap the recipe or use it as the starting point for a custom meal.",
        desktop: {
          src: "/images/projects/mealmate/desktop/order-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Lunch menu with options to customise, move or duplicate the meal",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/order-plan.webp",
          alt: "Mobile · Lunch actions open over the daily meal list",
        },
      },
      {
        title: "Start with an empty plan",
        caption: "Suggested calories give me a starting point for each meal. I can choose dishes myself or use Fill for me to get suggestions.",
        desktop: {
          src: "/images/projects/mealmate/desktop/empty-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · An empty day with a calorie target and four suggested amounts",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/empty-plan.webp",
          alt: "Mobile · Suggested calorie amounts for each empty meal slot",
        },
      },
      {
        title: "Add an extra meal",
        caption: "I can filter recipes, compare their nutrition or enter a meal manually. The list scrolls inside the dialog, keeping search and filters within reach.",
        desktop: {
          src: "/images/projects/mealmate/desktop/extra-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Recipe search and manual entry above a list of meals",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/extra-plan.webp",
          alt: "Mobile · Extra meal suggestions with calories, protein, fat and carbs",
        },
      },
      {
        title: "Set daily targets",
        caption: "I paired the profile fields with a live estimate. The chart translates percentages into grams, and a note explains why BMI alone can’t describe someone’s health.",
        desktop: {
          src: "/images/projects/mealmate/desktop/profile-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Nutrition profile with a calorie estimate and a note about BMI",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/profile-plan.webp",
          alt: "Mobile · Body measurements, activity level and daily calorie estimate",
        },
      },
      {
        title: "Understand the numbers",
        caption: "I added a worked example showing how activity and a goal change the calorie estimate. The same guide explains the role of each macronutrient and how editing the chart affects the split.",
        desktop: {
          src: "/images/projects/mealmate/desktop/guide-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Nutrition guide with a worked calorie example",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/guide-plan.webp",
          alt: "Mobile · A scrollable explanation of daily targets and macronutrients",
        },
      },
      {
        title: "Find a recipe",
        caption: "I can search by ingredient, compare protein per serving and save favourites for another day.",
        desktop: {
          src: "/images/projects/mealmate/desktop/recipes-viewport.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Three columns of recipes with cooking times, calories and macro badges",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/recipes-viewport.webp",
          alt: "Mobile · Recipe search, filters and colour-coded macro badges",
        },
      },
      {
        title: "Check a portion",
        caption: "For banana pancakes, I can compare household measures with grams, see what each ingredient contributes and follow the steps below.",
        desktop: {
          src: "/images/projects/mealmate/desktop/portions-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Banana pancakes with a serving breakdown and ingredient quantities",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/portions-plan.webp",
          alt: "Mobile · Banana pancake ingredients and step-by-step directions",
        },
      },
      {
        title: "Save a personal meal",
        caption: "I built a bowl with banana, Greek yogurt and granola, then set the yield to two. Switching between one serving and the whole recipe shows how the calories and macros add up.",
        desktop: {
          src: "/images/projects/mealmate/desktop/composer-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Create meal editor with three ingredients and an estimated 213 kcal per serving",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/composer-plan.webp",
          alt: "Mobile · Ingredients and calorie distribution per serving",
        },
      },
      {
        title: "Shop by aisle",
        caption: "The shopping list combines ingredients across meals. I can check off groceries by aisle and see only what’s left.",
        desktop: {
          src: "/images/projects/mealmate/desktop/shopping-viewport.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · A weekly shopping list grouped into aisles",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/shopping-viewport.webp",
          alt: "Mobile · Produce checklist with quantities in pieces and grams",
        },
      },
      {
        title: "Cook in batches",
        caption: "I can see how much to cook together, then check the amounts for each portion.",
        desktop: {
          src: "/images/projects/mealmate/desktop/prep-viewport.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Shared ingredients and individual portions side by side",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/prep-viewport.webp",
          alt: "Mobile · Batch quantities and serving counts for the week",
        },
      },
      {
        title: "Choose what goes on the menu",
        caption: "Diet and eating pattern sit alongside the number of meals per day. I can select multiple ingredients at once and keep preferences separate from foods to avoid.",
        desktop: {
          src: "/images/projects/mealmate/desktop/foods-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Meal and snack counts, diet choices and food preferences",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/foods-plan.webp",
          alt: "Mobile · Meal count, diet and ingredient choices",
        },
      },
      {
        title: "Review health preferences",
        caption: "The health question uses the same menu as other settings. Food allergies have their own checklist so I can select more than one.",
        desktop: {
          src: "/images/projects/mealmate/desktop/health-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Health menu and ingredient allergy checklist",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/health-plan.webp",
          alt: "Mobile · Health conditions menu and allergy options",
        },
      },
      {
        title: "Take a plan to another device",
        caption: "Settings save as I go. I can export a file, review it on another device and import it there. Each device keeps its own copy without a shared account.",
        desktop: {
          src: "/images/projects/mealmate/desktop/general-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · Language, units and instructions for transferring a local backup",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/general-plan.webp",
          alt: "Mobile · Settings with a nutrition shortcut and transfer controls",
        },
      },
      {
        title: "Connect the app to its story",
        caption: "A green card takes me to the project website. I kept it separate from software updates and placed the planning notes and references below it.",
        desktop: {
          src: "/images/projects/mealmate/desktop/about-plan.webp",
          width: 1536,
          height: 980,
          alt: "Desktop · About with a preview of the MealMate website",
        },
        mobile: {
          src: "/images/projects/mealmate/mobile/about-plan.webp",
          alt: "Mobile · Explore MealMate card and planning notes",
        },
      },
    ],
  },
  {
    slug: "pocketjam",
    personal: true,
    title: "PocketJam",
    tagline: "A practice companion for cavaquinho and guitar, built around the moments I used to stop playing.",
    timeframe: "Personal project",
    role: "UX design & frontend development",
    summary:
      "I’m learning the cavaquinho. I built PocketJam to keep my tuner, metronome, chord diagrams, samba backing tracks and songbook together so I can spend more time playing.",
    coverImage: "/images/projects/pocketjam/share-v42.png",
    phonePreview: [
      { file: "scroll42", alt: "Songbook with adjustable auto-scroll", width: 640, height: 1385 },
      { file: "tuner-v31", alt: "Cavaquinho tuner", width: 640, height: 1385 },
      { file: "en2", alt: "Chord fingerings", width: 640, height: 1385 },
    ],
    accentColor: "#090e12",
    url: "https://github.com/dpisati/pocketjam",
    liveUrl: "https://music.pisati.dev/",
    technologies: ["nextjs", "react", "typescript", "tailwind"],
    designTools: [],
    company: {
      industry: "Personal project · Music practice",
      about:
        "I used one app to tune my cavaquinho and another to keep time. Then I’d search YouTube for a samba rhythm to play along with. Just as I settled into the groove, I’d come across a chord I didn’t know and stop to look up where to put my fingers.",
      notable:
        "I built PocketJam to cut down on those interruptions for me and anyone else learning to play.",
    },
    overview:
      "When I’m learning a tricky chord change, I start slowly and work my way up to playing along with a backing track.",
    objectives: [
      "I pluck a string on my cavaquinho or guitar and watch a continuous pitch curve. As I turn the tuning peg, I can see the line move towards the target.",
      "I tap a chord in the songbook to check the fingering, then practise the change to a steady beat on the metronome. Once I can keep time, I raise the tempo a few beats per minute.",
      "I pick a samba backing track by BPM and open it on YouTube at the speed I’ve been practising.",
    ],
    contributions: [
      "I put all five tools in a bottom bar so I can reach them with my thumb while holding the instrument.",
      "I paired 264 cavaquinho chord diagrams with their full names and arranged 92 exercises by difficulty. I can swipe left to advance through the quadradinhos, short chord sequences common in samba, or swipe right to practise the last one again.",
      "I built PocketJam as a progressive web app I can install on my phone. After the first load, the tuner, metronome, chord library and list of backing tracks work offline. Playing the YouTube videos requires an internet connection.",
    ],
    gallery: [
      {
        src: "/images/projects/pocketjam/tuner-v31.webp",
        alt: "Cavaquinho tuner showing the G string in tune",
        aspectRatio: "640 / 1385",
        caption: "The highlighted peg matches the string the microphone picks up.",
      },
      {
        src: "/images/projects/pocketjam/en1.webp",
        alt: "Four-beat metronome set to 100 BPM",
        aspectRatio: "640 / 1385",
        caption: "I can tap out a tempo or adjust it one beat per minute at a time.",
      },
      {
        src: "/images/projects/pocketjam/en2.webp",
        alt: "First exercise in C major with four cavaquinho chord diagrams",
        aspectRatio: "640 / 1385",
        caption: "I practise one turnaround at a time and swipe to the next. The course remembers where I stopped.",
      },
      {
        src: "/images/projects/pocketjam/songbook.webp",
        alt: "PocketJam songbook with search, artist names and favorite buttons",
        aspectRatio: "640 / 1385",
        caption: "I can search by title or artist, save favourites and add my own charts.",
      },
      {
        src: "/images/projects/pocketjam/scroll42.webp",
        alt: "Chord shortcuts above the song and a scrolling speed slider above the navigation bar",
        aspectRatio: "640 / 1385",
        caption: "I put the chords at the top and the speed control near my thumb. Auto-scroll works in both PDF and text views and remembers the speed I chose.",
      },
      {
        src: "/images/projects/pocketjam/chord-view.webp",
        alt: "B dominant seventh fingering diagram over a song sheet",
        aspectRatio: "640 / 1385",
        caption: "I tap a chord to see where to put my fingers. Scrolling pauses while I swipe between diagrams, so I can return to the same line.",
      },
      {
        src: "/images/projects/pocketjam/en3.webp",
        alt: "Backing tracks listed by tempo with links to YouTube",
        aspectRatio: "640 / 1385",
        caption: "I can choose a backing track at a comfortable speed and open it on YouTube.",
      },
    ],
  },
  {
    slug: "pawwatch",
    personal: true,
    title: "PawWatch",
    tagline: "An old phone, a second life and two Scottish Terriers.",
    timeframe: "Personal project",
    role: "UX design & full-stack development",
    summary:
      "I built PawWatch in my spare time to check in on my two Scotties. An old phone lets me see how they’re doing, say hello and catch up on any barking I missed.",
    coverImage: "/images/projects/pawwatch/terriers-hero-scottie.webp",
    accentColor: "#F3D397",
    phonePreview: [
      { file: "welmob-scottie", alt: "Welcome screen", width: 780, height: 1688 },
      { file: "live-viewer", alt: "Demo video of two Scotties", width: 780, height: 1688 },
      { file: "camera-activity", alt: "Camera activity history", width: 780, height: 1688 },
    ],
    url: "https://github.com/dpisati/PawWatch",
    liveUrl: "https://www.pisati.dev/pawwatch",
    technologies: ["react", "javascript", "tailwind", "node", "express", "docker"],
    designTools: [],
    company: {
      industry: "Personal project · Pet care",
      about:
        "I wondered if an old phone tucked away in a drawer could double as a home security camera. My two Scottish Terriers gave me a good reason to try. I wanted to see how they were doing while I was out and know if they’d been barking before I checked in.",
    },
    overview:
      "I prop up the old phone at home, plug it in and leave PawWatch open. From another device, I join the same private room to see and hear what’s happening at home. When I tap “I’m heading out”, the app marks the start of my time away. I can check the bark history later, even if I never opened the viewer while I was out.",
    objectives: [
      "Rejoin the last room with a tap, or forget it on a shared device.",
      "Keep the camera in view while I check the activity log or adjust the sound.",
      "See how often the dogs barked and for how long, with a breakdown by day.",
    ],
    contributions: [
      "I put the controls over the full-screen feed so I can reach them with one thumb without scrolling past the dogs.",
      "I separated listening from speaking. I can keep listening in the background, say a quick hello or play a gentle music loop on the phone at home.",
      "I made PawWatch an installable web app and added automatic reconnection for brief network drops. Background audio and picture in picture depend on the browser and device.",
    ],
    process: [
      {
        title: "Connecting two phones",
        description: "I built the interface in React and JavaScript, with Tailwind CSS for the layout. The camera phone asks for access to its camera and microphone. A Node.js server running Express uses Socket.IO to help the two browsers find each other, then WebRTC carries live video and audio between them.",
      },
      {
        title: "Listening for barks",
        description: "A door closing can be as loud as a bark. I needed a way to tell those sounds apart. An AudioWorklet collects short samples on the camera phone. A Web Worker runs Google’s YAMNet model through MediaPipe to score likely barks and yips. I can fine-tune both the microphone threshold and the minimum score from the viewer.",
      },
      {
        title: "Catching up later",
        description: "I group nearby detections into episodes. The server saves the time, duration and peak level for each one. That lets me look back at the afternoon without keeping a recording of my living room.",
      },
      {
        title: "Finding activity between check-ins",
        description: "A quiet room can still be busy. I added local motion analysis alongside bark detection, with alerts and activity filters so I can find movement without listening through the whole afternoon. Motion tells me when to look, not which dog moved.",
      },
      {
        title: "Keeping control of the room",
        description: "Watching the feed and managing the room are different responsibilities. I added server-side permission checks for master room controls so the server decides who can use them, even if a client shows the wrong controls.",
      },
      {
        title: "Keeping the room open",
        description: "I made language and theme changes apply without reconnecting the camera. The viewer can also return to an active room after a reload if the saved session is still valid.",
      },
    ],
    outcomes: [
      "This is the part of software development I enjoy in my spare time. A small frustration at home gives me something to build, try with my dogs and keep improving.",
    ],
    galleryIntro: "Here’s how I use PawWatch, from setting up the phone at home to checking in while I’m out. These screens use a simulated feed and sample events.",
    gallery: [
      {
        src: "/images/projects/pawwatch/welmob-scottie.webp",
        alt: "PawWatch sign-in with two illustrated Scottish Terriers",
        aspectRatio: "390 / 844",
        caption: "I gave my two Scotties a spot on the welcome screen. The blue and red collars are a little nod to them.",
      },
      {
        src: "/images/projects/pawwatch/saved-room-scottie.webp",
        alt: "Watch tab with the living room saved and the passcode hidden",
        aspectRatio: "390 / 844",
        caption: "On my own phone, I can rejoin the living room without typing the code again. If I’ve borrowed a device, I can forget the room when I’m done.",
      },
      {
        src: "/images/projects/pawwatch/camera-host.webp",
        featuredInGallery: true,
        alt: "Camera host showing one viewer and a button to stop the music playing at home",
        aspectRatio: "390 / 844",
        caption: "The phone at home shows how many people are watching. If music is playing, I can stop it here too.",
      },
      {
        src: "/images/projects/pawwatch/live-viewer.webp",
        featuredInGallery: true,
        alt: "Full-screen viewer with background listening and calm music switched on",
        aspectRatio: "390 / 844",
        caption: "The headphones let me keep listening when I switch apps. The music note plays a quiet loop for the dogs back home.",
      },
      {
        src: "/images/projects/pawwatch/talk-back.webp",
        alt: "Live viewer with the microphone active and a red Stop talking button",
        aspectRatio: "390 / 844",
        caption: "When I want to say hello, I tap Talk. The red button shows my microphone is live. I can stop at any time, and it switches off after 30 seconds.",
      },
      {
        src: "/images/projects/pawwatch/preferences.webp",
        alt: "PawWatch settings with language and appearance controls",
        aspectRatio: "390 / 844",
        caption: "I can switch between Portuguese and English, or follow the phone’s light and dark settings without leaving the room.",
      },
      {
        src: "/images/projects/pawwatch/bark-settings.webp",
        alt: "Volume and bark classification thresholds with live meters",
        aspectRatio: "390 / 844",
        caption: "If a quiet bark goes unnoticed, I can lower the volume threshold remotely. If everyday sounds keep showing up, I can raise the minimum bark score.",
      },
      {
        src: "/images/projects/pawwatch/camera-activity.webp",
        featuredInGallery: true,
        alt: "Bark history grouped by day with episode times, duration and peak level",
        aspectRatio: "390 / 844",
        caption: "If I missed something, I can look back by day or just at the time I was away. Each episode shows its estimated duration and peak microphone level.",
      },
    ],
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
