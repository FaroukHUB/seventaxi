import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingCall, MobileActionBar } from "@/components/site/MobileActionBar";
import { InViewObserver } from "@/components/site/InView";
import { getSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: SITE.name,
    url: SITE.url,
    telephone: "+33764326432",
    image: `${SITE.url}/images/van-paris-nuit.jpg`,
    areaServed: ["Paris", "Bezons", "La Défense", "Ermont", "Argenteuil", "Val-d'Oise", "Hauts-de-Seine", "Île-de-France", "Aéroport Roissy-Charles de Gaulle", "Aéroport d'Orly", "Aéroport de Beauvais"],
    provider: {
      "@type": "LocalBusiness",
      name: s.company.tradeName,
      telephone: "+33764326432",
      address: { "@type": "PostalAddress", streetAddress: "13 rue de Maldegem", postalCode: "95120", addressLocality: "Ermont", addressCountry: "FR" },
      image: `${SITE.url}/images/logo.png`,
      openingHours: "Mo-Su 00:00-23:59",
      priceRange: "€€",
    },
    availableChannel: { "@type": "ServiceChannel", servicePhone: "+33764326432" },
  };
  return (
    <>
      <Header />
      <main className="theme-light">{children}</main>
      <Footer company={s.company} />
      <MobileActionBar />
      <FloatingCall />
      <InViewObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
