import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sahaara Sangati",
    short_name: "Sahaara",
    description:
      "A secular non-governmental organisation working alongside families in the Vasai–Virar region since 2002.",
    lang: "en-IN",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f9f1e4",
    theme_color: "#ed780d",
    categories: ["education", "health", "nonprofit"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
