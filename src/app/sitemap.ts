import type { MetadataRoute } from "next";
import { baseURL, getProjects, routes } from "@/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.entries(routes).filter(([, enabled]) => enabled).map(([path]) => path),
    ...getProjects().map(({ slug }) => `/projects/${slug}`),
    "/pawwatch",
    "/pawwatch/install",
  ];
  return paths.map(path => ({ url: new URL(path, baseURL).href }));
}
