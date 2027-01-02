import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cynexsys | IT & Aerospace",
    short_name: "Cynexsys",
    description: "Software, research, applied intelligence, geospatial systems, and emerging aerospace engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#030711",
    theme_color: "#22d3ee",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
