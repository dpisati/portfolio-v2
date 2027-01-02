import { proworkflowIllustrations, urbanIllustrations } from "./galleryCredits";
import { mappedCareerHistory } from "@/resources/career-history";
import type {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Projects,
  Social,
  Work,
} from "@/types";

const person: Person = {
  firstName: "Daniel",
  lastName: "Pisati",
  name: "Daniel Pisati",
  role: "Frontend Developer and UX Designer",
  avatar: "/images/avatar.png",
  icon: "/icon.png",
  email: "daniel@pisati.dev",
  location: "Pacific/Auckland",
  languages: ["English", "Portuguese"],
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/dpisati",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/daniel-pisati/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/daniel-pisati-hero.jpg",
  label: "Home",
  title: `${person.name} | UX Designer and Frontend Developer`,
  description: `Daniel Pisati is a UX designer and frontend developer based in New Zealand. Explore his work in product design, React, TypeScript and AI-assisted development.`,
  headline: <>UX Designer and Frontend Developer</>,
  subline: <>UX design, frontend development and AI-assisted implementation.</>,
  quickPitch: (
    <>I love designing things, and I love building them too. Being at home on both sides helps me smooth out the bumps between design and code, so good ideas don’t get lost along the way.</>
  ),
  philosophy: {
    display: true,
    title: "How I think",
    description: (
      <>
        For me, <span className="mindset-highlight">design is a cycle</span>. I revisit how people use a feature, keep what still works and rethink what gets in their way. When a new tool makes a different interaction possible, I explore how we could rethink the existing interface. Could people edit a task right on the board instead of opening a separate screen?
      </>
    ),
    items: [
      {
        icon: "figma",
        title: "Design the interaction",
        description: (
          <>
            What’s someone trying to do? I sketch the flow and look for places where a clearer label or layout could make the next step obvious.
          </>
        ),
      },
      {
        icon: "rocket",
        title: "Build for reuse",
        description: (
          <>
            I look for patterns across screens. If a date picker works well on a project board, I want people to recognise it when they’re scheduling a meeting.
          </>
        ),
      },
      {
        icon: "globe",
        title: "Review the working UI",
        description: (
          <>
            I test the flow in the app as I build it. Can I get through it with a keyboard? What happens if a name is long or a page takes a while to load?
          </>
        ),
      },
    ],
  },
  toolkit: {
    display: true,
    title: "What I work with",
    description: "These are the tools I reach for today. They change over time, and I love trying new ones and adapting when something could help me work better.",
    categories: [
      { title: "Design & prototyping", description: "At ProWorkflow, I used Figma to compare layouts, refine interfaces and test interactions with the team before we started coding.", items: ["figma", "affinity", "canva", "photoshop", "autocad"] },
      { title: "Frontend", description: "At Syncaida, I build reusable components in React and TypeScript so familiar interactions work consistently across the product.", items: ["react", "typescript", "nextjs", "tailwind"] },
      { title: "Development & testing", description: "With Claude and Codex, I spend less time prototyping in Figma and can test ideas sooner, directly in the app.", items: ["claude", "codex", "graphql", "docker"] },
    ],
  },
  collaboration: {
    display: true,
    title: "Good ideas grow together",
    closing: (
      <>
        I like to share a rough sketch and ask, “Am I missing something?”
        I bring the feedback together and look at <span className="mindset-highlight">how it fits the bigger picture.</span>{" "}
        When someone spots something
        I’ve missed, I adjust the design with <span className="mindset-highlight">everyone who uses it</span> in mind.
      </>
    ),
    items: [
      {
        icon: "book",
        title: "Understanding another perspective",
        description: (
          <>
            When a teammate suggests a different approach, I want to understand why. Talking through a real example often helps us see where each idea works best.
          </>
        ),
      },
      {
        icon: "document",
        title: "A clear point of view",
        description: (
          <>
            I like to bring an idea to get us started, and I’m open about the parts I’m not sure of. I’m happy to change my mind, and once we pick a direction together, I’ll help carry it through to release.
          </>
        ),
      },
      {
        icon: "person",
        title: "Sharing what we know",
        description: (
          <>
            I don’t like keeping what I learn to myself. If you’re curious about something I know, I’d love to sit down and go through it with you. I usually come away having learned something too.
          </>
        ),
      },
    ],
  },
  selectedWork: {
    display: true,
    title: "Selected work",
    description: (
      <>
        <span data-reveal=""><strong className="mindset-highlight">AI-assisted</strong> UX and frontend delivery at Syncaida</span>
        <span data-reveal="">Classic to Nexus <strong className="mindset-highlight">redesign</strong> at ProWorkflow</span>
        <span data-reveal="">Dashboards for Phocas’ <strong className="mindset-highlight">30,000+ users</strong></span>
      </>
    ),
    cta: "View all projects",
    count: 2,
  },
  designMindset: {
    display: true,
    eyebrow: "Design × Engineering",
    title: "From a sketch to a working screen",
    lead: (
      <>
        I’m comfortable taking a feature <span className="mindset-highlight">from a rough brief to release.</span>
      </>
    ),
    paragraphs: [
      "On a busy workboard, I use design principles such as colour, spacing, typography and contrast to create a clear visual hierarchy. People can spot overdue tasks without reading every row.",
      "How an interface behaves is part of the design too. When I build one, I think about what should still be there after a refresh, like your filters or a half-written comment, and how new data can load without the screen flickering. And when you find the right view, its link should open that same view for whoever you share it with.",
    ],
    concepts: ["Visual hierarchy", "Responsiveness", "Typography", "Reusable components", "Interaction design", "State management"],
    closing: (
      <>
        I’m both a designer and a developer.<span className="mindset-detail"> As I work out how to
        build an interface, I’m also thinking about how it will feel to use.</span>
      </>
    ),
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, a UX designer and frontend developer with a background in product design. Explore my work history, education and technical skills.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <p>I’m a <span className="mindset-highlight">designer-turned-developer</span> who loves the space where “how it looks” meets “how it works.”</p>
        <p>
          After graduating in Product Design, I spent <span className="mindset-highlight">ten years working as a designer</span>.
          While designing furniture, I wrote my first JavaScript algorithm to help the factory import
          orders from franchise stores with more detail and accuracy. That’s how I found another way to do
          what I love most: <span className="mindset-highlight">solve problems</span>.
        </p>
        <p>
          That first script led to freelance projects, and I’ve now worked as a developer for over five years.
          I combine <span className="mindset-highlight">UX design with development</span> to take a feature from a rough sketch to a working interface.
          I build reusable components, connect them to APIs and test the flow in the app. Seeing how it
          works with real data often changes what I thought was a good idea on paper.
        </p>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: mappedCareerHistory,
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education & Training",
    institutions: [
      {
        name: "Bachelor of Product Design",
        shortName: "BDes Product Design",
        institution: "Mackenzie",
        logo: "/images/tools/mackenzie.png",
        location: "São Paulo, Brazil",
        timeframe: "2007–2011",
        description: "During my four-year bachelor’s degree, I took product ideas from early sketches and technical drawings to 3D models, physical prototypes and finished products. I also studied design principles and semiotics and applied them to visual communication and packaging design.",
      },
      {
        name: "UX Design Certificate",
        institution: "Google",
        logo: "/images/tools/google.png",
        timeframe: "2023",
        description: "I used design thinking to turn insights from user interviews into wireframes and interactive Figma prototypes. Usability testing helped me challenge assumptions, refine the design and revisit the original problem when needed.",
      },
      {
        name: "Full-Stack Development",
        institution: "Rocketseat",
        logo: "/images/tools/rocketseat.png",
        timeframe: "2022",
        description: "I earned certificates in React and Node.js and built web and mobile apps from scratch in full-stack bootcamps. I learnt how front-end and back-end development fit together, applying software architecture fundamentals to connect interfaces, APIs, databases and third-party services.",
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      { title: "Figma", src: "/images/icons/figma.png", description: "Figma is a shared design space where I compare layouts and test interactions with the team before building them." },
      { title: "Layout", src: "/images/icons/ui-ux.png", description: "I use spacing, alignment and visual hierarchy to help people see what matters first on a busy screen." },
      { title: "Wireframing", src: "/images/icons/wireframing.png", description: "Wireframes are simple sketches of a screen. They help me work out what goes where before refining the visual details." },
      { title: "Prototyping", src: "/images/icons/prototyping.png", description: "A prototype lets people try a flow early. I use it to spot confusing steps while changes are still easy to make." },
      { title: "Responsive design", src: "/images/icons/responsive.png", description: "I adapt layouts and controls to different screen sizes so a task works as well on a phone as on a laptop." },
      { title: "HTML", src: "/images/icons/html.png", description: "HTML gives pages their structure. I use meaningful headings, links and labels so people can navigate with assistive technology." },
      { title: "CSS", src: "/images/icons/css.png", description: "CSS controls how a page looks and adapts. I use it to translate design decisions into layouts, colours and motion." },
      { title: "Sass", src: "/images/icons/sass.png", description: "Sass adds reusable patterns to CSS. It helps me keep styles consistent across similar components." },
      { title: "CSS Modules", description: "CSS Modules scope styles to a component so changing one screen is less likely to affect another." },
      { title: "Tailwind CSS", src: "/images/icons/tailwind.png", description: "Tailwind provides small styling classes that let me try spacing and layout changes directly in a working interface." },
      { title: "Emotion CSS", src: "/images/icons/emotion.png", description: "Emotion lets me write styles in JavaScript so a component’s appearance can respond to its state or theme." },
      { title: "Material UI", src: "/images/icons/mui.png", description: "Material UI provides ready-made React controls. I adapt them to the product so forms and menus feel consistent." },
      { title: "JavaScript", src: "/images/icons/javascript.png", description: "JavaScript makes interfaces interactive. I use it to respond to actions and update what people see on screen." },
      { title: "TypeScript", src: "/images/icons/typescript.png", description: "TypeScript checks the shape of data as I code. It helps catch mistakes before they turn into broken interactions." },
      { title: "React", src: "/images/icons/react.png", description: "React lets me build screens from reusable pieces, so the same control can behave consistently across a product." },
      { title: "Next.js", description: "Next.js handles routing and rendering for React apps. I use it to serve pages quickly and make them easy to share." },
      { title: "Redux", src: "/images/tools/redux-original.svg", description: "Redux keeps shared application data in one place, so different parts of a screen stay in sync." },
      { title: "Storybook", src: "/images/tools/storybook-original.svg", description: "Storybook displays components in isolation. I can check loading, empty and error states without recreating each situation in the app." },
      { title: "Node.js", src: "/images/tools/nodejs-original.svg", description: "Node.js runs JavaScript on the server. I use it to build services that supply data to the interface." },
      { title: "Express", description: "Express helps define how a server responds to requests, such as retrieving the data behind a map." },
      { title: "Go", src: "/images/tools/go.svg", description: "Go is a programming language for building services. It helps me work on the server logic behind a user action." },
      { title: "Python", src: "/images/tools/python.svg", description: "Python is useful for automating repetitive work and processing data before it reaches the interface." },
      { title: "GraphQL", src: "/images/icons/graphql.png", description: "GraphQL lets a screen request the specific data it needs, such as a task’s title, owner and due date." },
      { title: "REST APIs", description: "REST APIs let an interface communicate with a server through predictable requests to load, save or update information." },
      { title: "PostgreSQL", src: "/images/tools/postgresql-original.svg", description: "PostgreSQL stores related records in a database. I use queries to bring together the information a screen needs." },
      { title: "Firebase", src: "/images/tools/firebase-original.svg", description: "Firebase provides services such as sign-in and data storage, which help me build working prototypes quickly." },
      { title: "AWS", description: "Amazon Web Services provides cloud infrastructure for running applications and storing the data they use." },
      { title: "Docker", src: "/images/tools/docker.svg", description: "Docker packages a service with its dependencies so the team can run it in a consistent environment." },
      { title: "Git", src: "/images/icons/git.png", description: "Git tracks changes to code. I can explore an idea on a separate branch and return to an earlier version if needed." },
      { title: "GitHub", description: "GitHub gives the team a shared place to discuss changes, run checks and bring work together." },
      { title: "VS Code", src: "/images/tools/vscode-original.svg", description: "Visual Studio Code is the editor where I navigate projects, write code and track down bugs." },
      { title: "Jest", src: "/images/tools/jest-plain.svg", description: "Jest runs automated tests on individual pieces of code so I can catch unexpected changes in behaviour." },
      { title: "Playwright", src: "/images/tools/playwright-original.svg", description: "Playwright tests tasks in real browsers, such as filling out a form and checking that the right confirmation appears." },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "Work",
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const projects: Projects = {
  path: "/projects",
  label: "Projects",
  title: "Projects",
  description: `Explore ${person.name}’s UX and frontend case studies, including SaaS workflows, data visualisation and real-time video.`,
  // Add a new case study by appending to the `projects` array in resources/projects.ts
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery",
  description: `Sometimes a picture makes an idea click. Here are a few illustrations, posters and product visuals I made with marketing and sales teams to help explain how things work.`,
  projects: [
    {
      title: "ProWorkflow",
      desc: proworkflowIllustrations,
      images: [
        {
          src: "/images/projects/mkt/proworkflow/File10.png",
          alt: "ProWorkflow homepage with project charts, team workload and weekly tracked time",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File11.png",
          alt: "Time tracking in ProWorkflow with a running timer, manual log form and mobile app",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File12.png",
          alt: "Project summary cards for time spent, budget, due date, margin and profit",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File13.png",
          alt: "Quote editor with a list of quotes and their approval status",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File14.png",
          alt: "Project messages with a thread list, an open message and a notification",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File15.png",
          alt: "Team structure chart where staff are dragged between groups and roles",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File16.png",
          alt: "Invoice editor with a three-step flow for creating an invoice",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File17.png",
          alt: "Task details with work stage history, project files and tracked time",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File18.png",
          alt: "Client list with a company details window showing its contacts",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File19.png",
          alt: "Roles and permissions settings with a warning about clients without a role",
          orientation: "horizontal",
        },
        // {
        //   src: "/images/projects/mkt/proworkflow/File2.png",
        //   alt: "File2.png",
        //   orientation: "horizontal",
        // },
        {
          src: "/images/projects/mkt/proworkflow/File20.png",
          alt: "Report menu beside a summary of projects grouped by client",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File21.png",
          alt: "Weekly schedule showing the tasks assigned to each staff member",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File22.png",
          alt: "Products and services table with cost, margin and profit forecasts",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File23-2.png",
          alt: "Weekly timesheet calendar with a form for adding a time entry",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File23.png",
          alt: "Task with a running timer, tracked time and a profit forecast",
          orientation: "horizontal",
        },

        // {
        //   src: "/images/projects/mkt/proworkflow/File3.png",
        //   alt: "File3.png",
        //   orientation: "horizontal",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/File4.png",
        //   alt: "File4.png",
        //   orientation: "horizontal",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/File5.png",
        //   alt: "File5.png",
        //   orientation: "horizontal",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/File6.png",
        //   alt: "File6.png",
        //   orientation: "horizontal",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/File7.png",
        //   alt: "File7.png",
        //   orientation: "horizontal",
        // },
        {
          src: "/images/projects/mkt/proworkflow/File8.png",
          alt: "Gantt chart of a multi-phase project with completed, active and overdue items",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File9.png",
          alt: "Kanban board with a task card being dragged between columns",
          orientation: "horizontal",
        },
        // {
        //   src: "/images/projects/mkt/proworkflow/mobile1.png",
        //   alt: "mobile1.png",
        //   orientation: "vertical",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/mobile2.png",
        //   alt: "mobile2.png",
        //   orientation: "vertical",
        // },
        // {
        //   src: "/images/projects/mkt/proworkflow/mobile3.png",
        //   alt: "mobile3.png",
        //   orientation: "vertical",
        // },
        {
          src: "/images/projects/mkt/proworkflow/File24.jpg",
          alt: "ProWorkflow Kanban board on a desktop computer",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File25.jpg",
          alt: "Two people working beside a ProWorkflow Gantt chart on a desktop computer",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File26.jpg",
          alt: "Person taking notes beside a laptop showing a ProWorkflow Gantt chart",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File27.jpg",
          alt: "Person holding a laptop that shows a ProWorkflow Kanban board",
          orientation: "horizontal",
        },
      ],
    },
    {
      title: "Urban Intelligence",
      desc: urbanIllustrations,
      images: [
        {
          src: "/images/projects/mkt/ui/01.png",
          alt: "Urban Intelligence planning dashboard with maps, charts and asset views",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/02.png",
          alt: "Urban Intelligence dashboard screens and a list of its features",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/03.png",
          alt: "Exporting a property report from the Urban Intelligence dashboard",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/04.png",
          alt: "Adding and filtering map layers in the Urban Intelligence dashboard",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/05.png",
          alt: "Flood risk for roads, with exposure, replacement cost and severity charts",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/06.png",
          alt: "Urban Intelligence risk map on a laptop, tablet and phone, with a printed report",
          orientation: "horizontal",
        },
      ],
    },
    {
      title: "More from the studio",
      desc: "The Mixr illustrations here are my own original work. I drew each one by hand in Figma before I started using AI.",
      images: [
        // {
        //   src: "/images/projects/mkt/mixr/mixr-0.png",
        //   alt: "01.png",
        //   orientation: "vertical",
        // },
        {
          src: "/images/projects/mkt/mixr/mixr-1.png",
          alt: "Isometric icons of a phone scanning an image to reveal 3D objects, video and other media",
          orientation: "vertical",
        },
        {
          src: "/images/projects/mkt/joinery-scene/js-1.png",
          alt: "Cover and inside pages of the Joinery Scene ordering guide",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/suncorp/suncorp-1.jpg",
          alt: "Suncorp “Let’s get started” screen on a phone, tablet and laptop",
          orientation: "horizontal",
        },
      ],
    },
  ],
};

export { about, blog, gallery, home, newsletter, person, projects, social, work };
