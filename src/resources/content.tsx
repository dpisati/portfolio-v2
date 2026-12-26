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
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Daniel",
  lastName: "Pisati",
  name: "Daniel Pisati",
  role: "Frontend Developer and UX Designer",
  avatar: "/images/avatar.png",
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
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} | UX Designer and Frontend Developer`,
  description: `Explore Daniel Pisati’s UX design and frontend development work, from Figma prototypes to React and TypeScript applications for business teams.`,
  headline: <>UX Designer and Frontend Developer</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: <>UX design, frontend development and AI-assisted implementation.</>,
  quickPitch: (
    <>
      I design and build web apps for teams managing projects, customers and data.
      <span data-paragraph>With over a decade in design and five years in frontend development, I take features from early sketches to tested React and TypeScript interfaces.</span>
    </>
  ),
  philosophy: {
    display: true,
    title: "How I think",
    items: [
      {
        icon: "figma",
        title: "Design the interaction",
        description: (
          <>
            What’s someone trying to do here? I sketch the steps, then look for places where a clearer label or a simpler layout might help.
          </>
        ),
      },
      {
        icon: "rocket",
        title: "Build reusable components",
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
            I review the code and try the flow myself. Can I get through it with a keyboard? What happens if a name is long or a page takes a while to load?
          </>
        ),
      },
    ],
  },
  toolkit: {
    display: true,
    title: "What I work with",
    description: "A filter on a busy table looks simple. Here’s how I take it from a sketch to a tested React component.",
    categories: [
      { title: "Design & prototyping", description: "I compare layouts in Figma and choose one that makes it easy to see which filters are active and clear them individually.", items: ["figma", "affinity", "canva", "photoshop", "autocad", "inventor", "microvellum"] },
      { title: "Frontend", description: "I build a reusable filter in React and try it with long labels, a small screen and just a keyboard.", items: ["react", "nextjs", "typescript", "javascript", "tailwind", "css-modules"] },
      { title: "Development & testing", description: "I ask Claude and Codex to help with repetitive code, then review the changes and use Playwright to check the flow.", items: ["claude", "codex", "graphql", "playwright", "docker"] },
    ],
  },
  collaboration: {
    display: true,
    title: "Good ideas grow together",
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
            I come to the team with a recommendation and explain the trade-offs. If someone sees a better way, I’m happy to change course and carry the idea through to release.
          </>
        ),
      },
      {
        icon: "person",
        title: "Sharing what we know",
        description: (
          <>
            If I’ve figured something out, I’m always happy to walk someone through it. I love when we sit down to solve one thing and both come away having learned something.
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
        <span data-reveal="">AI-assisted UX and frontend delivery at Syncaida</span>
        <span data-reveal="">Classic to Nexus redesign at ProWorkflow</span>
        <span data-reveal="">Dashboards for Phocas’ 30,000+ users</span>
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
      <div key="single">
        Years of working in both design and frontend development have taught me when to sketch a flow in Figma and when to go straight to React. I make those calls independently and see the work through to testing and delivery.
      </div>,
    ],
    concepts: ["Component composition", "States", "Variants", "Responsiveness", "Accessibility"],
    closing: (
      <>
        I enjoy collaborating across design and development to create user experiences that are both
        thoughtful and practical.
      </>
    ),
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, a UX designer and frontend developer with a background in industrial design. Explore my work history, education and technical skills.`,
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
        I’m a designer-turned-developer who loves the space where “how it looks” meets “how it works.”
        <span data-paragraph>I started out designing furniture. My first bit of code helped get order details from the showroom to the factory.
        I still love that feeling of making an everyday task a little easier for someone.</span>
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
    title: "Studies",
    institutions: [
      {
        name: "Bachelor of Industrial Design",
        logo: "/images/tools/mackenzie.png",
        description: <>Universidade Presbiteriana Mackenzie · São Paulo, Brazil (2007–2011)</>,
      },
      {
        name: "UX Design Certificate",
        logo: "/images/tools/google.png",
        description: (
          <>
            Google (2023). I practised interviewing people, sketching ideas and testing prototypes.
          </>
        ),
      },
      {
        name: "Full Stack Development Certification",
        logo: "/images/tools/rocketseat.png",
        description: <>Rocketseat – Fullstack Development (2022) - React / Node / TypeScript.</>,
      },
      // {
      //   name: "Skynet – Inventor Assembly & Machine Design (2011)",
      //   description: <>Certification – Credential ID 1729889642.</>,
      // },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      { title: "Figma", src: "/images/icons/figma.png" },
      { title: "Layout", src: "/images/icons/ui-ux.png" },
      { title: "Wireframing", src: "/images/icons/wireframing.png" },
      { title: "Prototyping", src: "/images/icons/prototyping.png" },
      { title: "Responsive design", src: "/images/icons/responsive.png" },
      { title: "HTML", src: "/images/icons/html.png" },
      { title: "CSS", src: "/images/icons/css.png" },
      { title: "Sass", src: "/images/icons/sass.png" },
      { title: "CSS Modules" },
      { title: "Tailwind CSS", src: "/images/icons/tailwind.png" },
      { title: "Emotion CSS", src: "/images/icons/emotion.png" },
      { title: "Material UI", src: "/images/icons/mui.png" },
      { title: "JavaScript", src: "/images/icons/javascript.png" },
      { title: "TypeScript", src: "/images/icons/typescript.png" },
      { title: "React", src: "/images/icons/react.png" },
      { title: "Next.js" },
      { title: "Redux", src: "/images/tools/redux-original.svg" },
      { title: "Storybook", src: "/images/tools/storybook-original.svg" },
      { title: "Node.js", src: "/images/tools/nodejs-original.svg" },
      { title: "Express" },
      { title: "Go", src: "/images/tools/go.svg" },
      { title: "Python", src: "/images/tools/python.svg" },
      { title: "GraphQL", src: "/images/icons/graphql.png" },
      { title: "REST APIs" },
      { title: "PostgreSQL", src: "/images/tools/postgresql-original.svg" },
      { title: "Firebase", src: "/images/tools/firebase-original.svg" },
      { title: "AWS" },
      { title: "Docker", src: "/images/tools/docker.svg" },
      { title: "Git", src: "/images/icons/git.png" },
      { title: "GitHub" },
      { title: "VS Code", src: "/images/tools/vscode-original.svg" },
      { title: "Jest", src: "/images/tools/jest-plain.svg" },
      { title: "Playwright", src: "/images/tools/playwright-original.svg" },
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
      desc: "A few ways we introduced ProWorkflow’s tools to new teams.",
      images: [
        {
          src: "/images/projects/mkt/proworkflow/File10.png",
          alt: "File10.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File11.png",
          alt: "File11.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File12.png",
          alt: "File12.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File13.png",
          alt: "File13.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File14.png",
          alt: "File14.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File15.png",
          alt: "File15.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File16.png",
          alt: "File16.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File17.png",
          alt: "File17.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File18.png",
          alt: "File18.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File19.png",
          alt: "File19.png",
          orientation: "horizontal",
        },
        // {
        //   src: "/images/projects/mkt/proworkflow/File2.png",
        //   alt: "File2.png",
        //   orientation: "horizontal",
        // },
        {
          src: "/images/projects/mkt/proworkflow/File20.png",
          alt: "File20.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File21.png",
          alt: "File21.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File22.png",
          alt: "File22.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File23-2.png",
          alt: "File23-2.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File23.png",
          alt: "File23.png",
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
          alt: "File8.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File9.png",
          alt: "File9.png",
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
          alt: "File24.jpg",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File25.jpg",
          alt: "File25.jpg",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File26.jpg",
          alt: "File26.jpg",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/proworkflow/File27.jpg",
          alt: "File27.jpg",
          orientation: "horizontal",
        },
      ],
    },
    {
      title: "Urban Intelligence",
      desc: "A closer look at the maps and panels behind the product.",
      images: [
        {
          src: "/images/projects/mkt/ui/01.png",
          alt: "01.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/02.png",
          alt: "02.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/03.png",
          alt: "03.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/04.png",
          alt: "04.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/05.png",
          alt: "05.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/ui/06.png",
          alt: "06.png",
          orientation: "horizontal",
        },
      ],
    },
    {
      title: "More from the studio",
      desc: "A mix of posters and illustrations I made along the way.",
      images: [
        // {
        //   src: "/images/projects/mkt/mixr/mixr-0.png",
        //   alt: "01.png",
        //   orientation: "vertical",
        // },
        {
          src: "/images/projects/mkt/mixr/mixr-1.png",
          alt: "01.png",
          orientation: "vertical",
        },
        {
          src: "/images/projects/mkt/joinery-scene/js-1.png",
          alt: "01.png",
          orientation: "horizontal",
        },
        {
          src: "/images/projects/mkt/suncorp/suncorp-1.jpg",
          alt: "01.png",
          orientation: "horizontal",
        },
      ],
    },
  ],
};

export { about, blog, gallery, home, newsletter, person, projects, social, work };
