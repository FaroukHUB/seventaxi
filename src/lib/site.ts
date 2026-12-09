export const SITE = {
  name: "Seven Taxi",
  tagline: "Votre van taxi parisien 7 places",
  phoneDisplay: "07 64 32 64 32",
  phoneHref: "tel:+33764326432",
  whatsappNumber: "33764326432",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://seventaxi.fr",
  areas: ["Paris", "Bezons", "La Défense", "Île-de-France"],
  vehicle: "Peugeot e-Expert électrique",
};

export function whatsappLink(text?: string, phone = SITE.whatsappNumber) {
  const base = `https://wa.me/${phone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/vehicule", label: "Le véhicule" },
  { href: "/tarifs", label: "Tarifs & paiement" },
  { href: "/simulateur-prix-taxi", label: "Simulateur" },
  { href: "/mag", label: "Le Mag" },
  { href: "/contact", label: "Contact & hôtels" },
];
