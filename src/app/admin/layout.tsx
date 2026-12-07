import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Gestion", template: "%s · Gestion Seven Taxi" },
  robots: { index: false, follow: false },
  manifest: "/manifest.webmanifest",
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return children;
}
