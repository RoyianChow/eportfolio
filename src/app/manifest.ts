import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Royian Chowdhury | Full-Stack Developer & AI Builder",
    short_name: "Royian C.",
    description:
      "Toronto-based full-stack developer building production web apps, AI systems, automation backends, and enterprise software.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#09090b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
