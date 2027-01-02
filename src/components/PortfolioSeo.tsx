import type { Metadata } from "next";
import { baseURL, getProject, getProjects, home, person, social } from "@/resources";

import { toolLookup } from "@/resources/tools";

type Page = { path: string; title: string; description: string; image?: string; imageAlt?: string };
const absolute = (path: string) => new URL(path, baseURL).href;

export const expertise = ["UX design", "Frontend development", "Product design", "React", "TypeScript", "Figma", "AI-assisted development"];

function topics(path: string) {
  if (path === "/" || path === "/about") return expertise;
  if (path === "/projects") return ["UX case studies", "Frontend development", "Web applications"];
  if (path === "/work") return ["Interface design", "Usability", "UX redesign"];
  if (path === "/gallery") return ["Illustration", "Visual design", "Product graphics"];
  const project = getProject(path.split("/").pop() || "");
  if (!project) return [];
  const tools = [...project.technologies, ...project.designTools].map(id => toolLookup[id]?.title);
  return Array.from(new Set([project.title, project.role, ...tools].filter(Boolean)));
}

export function pageMetadata({ path, title, description, image, imageAlt }: Page): Metadata {
  const url = absolute(path);
  const images = [{
    url: absolute(image || home.image),
    width: 1200,
    height: 630,
    alt: imageAlt || `${person.name}, ${person.role}`,
  }];
  return {
    title, description,
    keywords: [person.name, ...topics(path)],
    alternates: { canonical: url },
    openGraph: {
      title, description, url, images, locale: "en_NZ", siteName: person.name,
      type: path.startsWith("/projects/") ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function PortfolioSeo({ path, title, description, image }: Page) {
  const url = absolute(path);
  const author = {
    "@type": "Person", "@id": absolute("/#daniel-pisati"), name: person.name,
    jobTitle: person.role, url: absolute("/about"),
    knowsAbout: expertise,
    homeLocation: { "@type": "Country", name: "New Zealand" },
    sameAs: social.map(item => item.link).filter(link => link?.startsWith("https://")),
  };
  const article = path.startsWith("/projects/");
  const profile = path === "/about";
  const data = {
    "@context": "https://schema.org",
    "@type": article ? "Article" : profile ? "ProfilePage" : path === "/" ? "WebSite" : "CollectionPage",
    "@id": absolute(path + (path === "/" ? "#website" : "#content")),
    url, name: path === "/" ? person.name : title, description,
    image: absolute(image || home.image), inLanguage: "en-NZ",
    keywords: topics(path),
    ...(path !== "/" && { isPartOf: { "@id": absolute("/#website") } }),
    ...(path === "/projects" && {
      mainEntity: {
        "@type": "ItemList",
        itemListElement: getProjects().map(({ title, slug }, index) => ({
          "@type": "ListItem", position: index + 1, name: title, url: absolute("/projects/" + slug),
        })),
      },
    }),
    ...(profile ? { mainEntity: author } : { author }),
    ...(article && {
      headline: title,
      mainEntityOfPage: {
        "@type": "WebPage", "@id": url,
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
            { "@type": "ListItem", position: 2, name: "Projects", item: absolute("/projects") },
            { "@type": "ListItem", position: 3, name: title, item: url },
          ],
        },
      },
    }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
