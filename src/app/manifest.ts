import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Seven Taxi – Admin",
    short_name: "Seven Taxi",
    description: "Tableau de bord Seven Taxi : réservations, planning, factures.",
    start_url: "/admin",
    display: "standalone",
    background_color: "#07080a",
    theme_color: "#07080a",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
