import type { Metadata } from "next";
import { baseURL, home, person, social } from "@/resources";

type Page = { path: string; title: string; description: string; image?: string };
const absolute = (path: string) => new URL(path, baseURL).href;

export function pageMetadata({ path, title, description, image }: Page): Metadata {
  const url = absolute(path);
  const images = [absolute(image || home.image)];
  return {
    title, description,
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
    sameAs: social.map(item => item.link).filter(link => link?.startsWith("https://")),
  };
  const article = path.startsWith("/projects/");
  const profile = path === "/about";
  const data = {
    "@context": "https://schema.org",
    "@type": article ? "Article" : profile ? "ProfilePage" : path === "/" ? "WebSite" : "CollectionPage",
    url, name: title, description, image: absolute(image || home.image), inLanguage: "en-NZ",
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
