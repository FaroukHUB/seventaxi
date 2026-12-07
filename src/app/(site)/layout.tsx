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
    image: `${SITE.url}/images/van-avant.jpg`,
    areaServed: ["Paris", "Bezons", "La Défense", "Île-de-France", "Aéroport Roissy-Charles de Gaulle", "Aéroport d'Orly", "Aéroport de Beauvais"],
    provider: {
      "@type": "LocalBusiness",
      name: s.company.tradeName,
      telephone: "+33764326432",
      address: s.company.address,
      openingHours: "Mo-Su 00:00-23:59",
      priceRange: "€€",
    },
    availableChannel: { "@type": "ServiceChannel", servicePhone: "+33764326432" },
  };
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer company={s.company} />
      <MobileActionBar />
      <FloatingCall />
      <InViewObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
