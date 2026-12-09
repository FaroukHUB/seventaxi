import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

// Police du site : Poppins (texte et titres)
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Seven Taxi – Taxi Van 7 places Paris, Bezons, La Défense | 24h/24",
    template: "%s | Seven Taxi – Taxi Van 7 places",
  },
  description:
    "Taxi van 7 places à Paris, Bezons et La Défense. Transferts aéroports Roissy CDG, Orly, Beauvais et gares pour groupes et familles avec bagages. Van TPMR avec rampe pour fauteuil roulant. Véhicule 100 % électrique, zéro émission. 24h/24 – 07 64 32 64 32.",
  keywords: [
    "taxi van 7 places Paris", "taxi 7 places Paris", "van TPMR Paris", "taxi TPMR", "taxi rampe fauteuil roulant", "taxi van Bezons", "taxi Bezons", "taxi Ermont",
    "taxi Argenteuil", "taxi La Défense", "taxi La Défense 7 places", "taxi groupe Roissy CDG",
    "taxi Roissy Charles de Gaulle", "taxi 7 places Orly", "taxi Orly Paris", "taxi Beauvais Paris",
    "taxi gare de Lyon", "taxi gare du Nord", "taxi Disneyland Paris", "taxi Versailles",
    "navette aéroport groupe", "taxi familial bagages", "taxi électrique Paris",
    "taxi PMR Paris", "taxi PMR Bezons", "taxi fauteuil roulant Île-de-France", "taxi 24h/24 Val-d'Oise",
  ],
  twitter: { card: "summary_large_image" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    images: [{ url: "/images/van-paris-nuit.jpg", width: 1280, height: 720, alt: "Van taxi Seven Taxi électrique de nuit à Paris" }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
