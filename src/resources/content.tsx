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
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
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
      I have a bachelor’s degree in Industrial Design, but it was a little tool I made for a furniture workshop that got me into coding.
      I’ve spent over a decade in design and several years building interfaces in React.
      These days, I work with Claude and Codex to try ideas faster and spend more time on how they feel to use.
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
        title: "Work with AI agents",
        description: (
          <>
            I split the work between Claude from Anthropic and Codex from OpenAI. I show each agent which components to use and how the pieces should work together.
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
    categories: [
      { icon: "figma", title: "Design & prototyping", items: ["figma", "photoshop", "autocad"] },
      { icon: "nextjs", title: "Frontend", items: ["react", "nextjs", "typescript", "javascript", "tailwind", "css-modules"] },
      { icon: "grid", title: "Development & testing", items: ["claude", "codex", "graphql", "playwright", "docker"] },
    ],
  },
  collaboration: {
    display: true,
    title: "How I work with teams",
    items: [
      {
        icon: "book",
        title: "Learning from each other",
        description: (
          <>
            A quick sketch often starts my favourite conversations. Someone sees a detail I missed, and we have a better idea to try together.
          </>
        ),
      },
      {
        icon: "document",
        title: "Happy to lend a hand",
        description: (
          <>
            Sometimes a teammate needs a diagram for a presentation or a hand with a prototype. I enjoy those small chances to work together.
          </>
        ),
      },
      {
        icon: "person",
        title: "Listening to people",
        description: (
          <>
            When someone gets stuck, I like to ask what they expected to happen. Their answer often points to a change I wouldn’t have thought of on my own.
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
        Here are two projects I’ve worked on lately. You can explore the screens and see how we got there.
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
        I like to ask <span className="mindset-highlight">what happens next?</span>
      </>
    ),
    paragraphs: [
      <div key="single">
        A form can look just right in Figma. Then someone opens it on a phone, misses a required field or loses their connection. I like to work through those moments with the team while we can still change the design.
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
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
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
        I started out designing furniture. My first bit of code helped get order details from the showroom to the factory.
        I still love that feeling of making an everyday task a little easier for someone.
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
        description: <>Mackenzie University (2007 - 2011)</>,
      },
      {
        name: "UX Design Certificate",
        description: (
          <>
            Google. Completed seven-course program covering full UX process: user research, defining
            pain points, ideation, wireframes, prototyping, usability testing, and iterative
            refinement (2023).
          </>
        ),
      },
      {
        name: "Fullstack Development Certification",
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
      { title: "HTML", src: "/images/icons/html.png" },
      { title: "CSS", src: "/images/icons/css.png" },
      { title: "SASS", src: "/images/icons/sass.png" },
      { title: "Tailwind", src: "/images/icons/tailwind.png" },
      { title: "Emotion CSS", src: "/images/icons/emotion.png" },
      { title: "Material UI", src: "/images/icons/mui.png" },
      { title: "React", src: "/images/icons/react.png" },
      { title: "JavaScript", src: "/images/icons/javascript.png" },
      { title: "Typescript", src: "/images/icons/typescript.png" },
      { title: "Node", src: "/images/icons/node.png" },
      { title: "Git", src: "/images/icons/github.png" },
      { title: "Graphql", src: "/images/icons/graphql.png" },

      { title: "Figma", src: "/images/icons/figma.png" },
      { title: "Layout", src: "/images/icons/ui-ux.png" },
      { title: "Wireframing", src: "/images/icons/wireframing.png" },
      { title: "Prototyping", src: "/images/icons/prototyping.png" },
      { title: "Responsive Design", src: "/images/icons/responsive.png" },
      // { title: "AutoCAD", src: "/images/icons/autocad.png" },
      // { title: "3D Modelling", src: "/images/icons/inventor.png" },
      // { title: "Photoshop", src: "/images/icons/photoshop.png" },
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
  description: `In-depth case studies of design and dev projects by ${person.name}`,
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
      title: "Additional Samples",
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
