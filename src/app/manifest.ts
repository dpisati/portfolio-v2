import type { MetadataRoute } from "next";
import { home, person } from "@/resources";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: home.title,
    short_name: person.name,
    description: home.description,
    start_url: "/",
    display: "browser",
    icons: [
      { src: person.icon, sizes: "192x192", type: "image/png" },
      { src: "/images/daniel-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
