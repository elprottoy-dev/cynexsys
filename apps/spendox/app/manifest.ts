import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SpendoX Expense Tracker",
    short_name: "SpendoX",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    icons: [192, 512].map(size => ({
      src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png",
    })),
  };
}
