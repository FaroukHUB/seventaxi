import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { Simulator } from "@/components/site/Simulator";
import { getSettings } from "@/lib/settings";
import { eur } from "@/lib/format";
import { SITE } from "@/lib/site";
import { IconPhone } from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: "Simulateur prix taxi Paris 2026 : calcul au km, tarifs A, B, C | Seven Taxi" },
  description:
    "Calculez le prix d'un taxi à Paris et en Île-de-France : itinéraire réel, tarifs A, B et C selon l'heure et le jour, forfaits Roissy-CDG et Orly, suppléments. Gratuit et détaillé.",
  alternates: { canonical: "/simulateur-prix-taxi" },
};
export const dynamic = "force-dynamic";

const fr = (n: number) => n.toFixed(2).replace(".", ",");

export default async function SimulateurPage() {
  const { tariffs: t } = await getSettings();
  const ex1 = t.priseEnCharge + 10 * t.kmA;
  const ex2 = t.priseEnCharge + 10 * t.kmB;
  const ex3 = t.priseEnCharge + 25 * t.kmC + 5 * t.extraPassenger;

  const faq: [string, string][] = [
    ["Comment est calculé le prix d'un taxi à Paris ?", `Le taximètre additionne la prise en charge (${fr(t.priseEnCharge)} €), un prix par kilomètre qui dépend du tarif en cours (A, B ou C) et, quand le taxi roule lentement ou est arrêté dans la circulation, un prix à l'heure. S'ajoutent éventuellement le supplément de réservation et ${fr(t.extraPassenger)} € par passager à partir du 5e. Le minimum d'une course est de ${fr(t.minimumFare)} €.`],
    ["Quelle est la différence entre les tarifs A, B et C ?", `Dans Paris, le tarif A (${fr(t.kmA)} €/km) s'applique du lundi au samedi de 10 h à 17 h. Le tarif B (${fr(t.kmB)} €/km) s'applique du lundi au samedi de 17 h à 10 h, et le dimanche et les jours fériés de 7 h à minuit. Le tarif C (${fr(t.kmC)} €/km) s'applique le dimanche de minuit à 7 h, en banlieue la nuit, le dimanche et les jours fériés, et au-delà de la petite couronne.`],
    ["Le prix des aéroports Roissy-CDG et Orly est-il fixe ?", `Oui. Entre Paris intra-muros et les aéroports, le prix est un forfait : ${eur(t.cdgRiveDroite)} (rive droite) ou ${eur(t.cdgRiveGauche)} (rive gauche) pour Roissy-CDG, ${eur(t.orlyRiveDroite)} (rive droite) ou ${eur(t.orlyRiveGauche)} (rive gauche) pour Orly, quel que soit le trafic. Seul le supplément à partir du 5e passager s'ajoute.`],
    ["Pourquoi le simulateur donne-t-il une fourchette ?", "Le kilométrage est calculé sur l'itinéraire réel, mais personne ne connaît à l'avance les embouteillages. Dans les bouchons, le compteur passe au prix horaire : la fourchette basse correspond à une circulation fluide, la haute à une circulation chargée."],
    ["Les bagages sont-ils payants ?", "Non. Les taxis parisiens ne facturent pas de supplément bagages. Le seul supplément lié aux passagers commence à partir de la 5e personne."],
    ["Peut-on payer par carte bancaire ?", "Oui. Tous les taxis parisiens doivent accepter la carte bancaire. Chez Seven Taxi, vous pouvez aussi payer en ligne à la réservation."],
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Simulateur prix taxi Paris",
      url: `${SITE.url}/simulateur-prix-taxi`,
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      provider: { "@type": "TaxiService", name: SITE.name, url: SITE.url, telephone: SITE.phoneDisplay },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Simulateur prix taxi", item: `${SITE.url}/simulateur-prix-taxi` },
      ],
    },
  ];

  const th = "px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400";
  const td = "px-4 py-3 text-ink-300";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        kicker="Simulateur gratuit"
        title="Combien coûte un taxi à Paris ?"
        text="Entrez votre trajet : le simulateur calcule l'itinéraire réel et applique les tarifs officiels du taxi parisien selon le jour, l'heure et la zone."
      />
      <section className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6">
        <Simulator />

        <div className="in-view space-y-4">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Comment se calcule le prix d&apos;une course</h2>
          <p className="leading-relaxed text-ink-300">
            Le prix des taxis parisiens est réglementé : il est fixé chaque année par arrêté et affiché dans chaque véhicule. Le taximètre additionne :
          </p>
          <ul className="space-y-2 text-ink-300">
            <li>• <strong className="text-white">la prise en charge</strong> : {eur(t.priseEnCharge)}, au départ de la course ;</li>
            <li>• <strong className="text-white">la distance</strong>, au prix du kilomètre du tarif en cours (A, B ou C) ;</li>
            <li>• <strong className="text-white">le temps</strong>, quand le taxi est arrêté ou roule lentement : le compteur passe alors au prix horaire ;</li>
            <li>• <strong className="text-white">les suppléments</strong> éventuels : réservation ({eur(t.bookingFee)} immédiate, {eur(t.bookingFeeAdvance)} à l&apos;avance) et {eur(t.extraPassenger)} par passager à partir du 5e.</li>
          </ul>
          <p className="text-ink-300">Quel que soit le trajet, une course ne peut pas coûter moins de <strong className="text-white">{eur(t.minimumFare)}</strong>, suppléments compris.</p>
        </div>

        <div className="in-view card overflow-x-auto">
          <div className="border-b border-white/5 p-6">
            <h2 className="font-display text-3xl text-white">Tarifs A, B et C : prix au kilomètre et à l&apos;heure</h2>
          </div>
          <table className="w-full min-w-[560px] text-sm">
            <thead className="border-b border-white/5"><tr><th className={th}>Tarif</th><th className={th}>Prix au km</th><th className={th}>Prix à l&apos;heure</th><th className={th}>Quand ?</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className={`${td} font-semibold text-white`}>A</td><td className={td}>{fr(t.kmA)} €</td><td className={td}>{fr(t.hourA)} €</td><td className={td}>Paris, du lundi au samedi de 10 h à 17 h</td></tr>
              <tr className="border-b border-white/5"><td className={`${td} font-semibold text-white`}>B</td><td className={td}>{fr(t.kmB)} €</td><td className={td}>{fr(t.hourB)} €</td><td className={td}>Paris du lundi au samedi de 17 h à 10 h, et le dimanche et jours fériés de 7 h à minuit · Banlieue (92, 93, 94) du lundi au samedi de 7 h à 19 h</td></tr>
              <tr><td className={`${td} font-semibold text-white`}>C</td><td className={td}>{fr(t.kmC)} €</td><td className={td}>{fr(t.hourC)} €</td><td className={td}>Paris le dimanche de minuit à 7 h · Banlieue de 19 h à 7 h, le dimanche et les jours fériés · Au-delà de la petite couronne, à toute heure</td></tr>
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["10 km dans Paris, un mardi à 14 h", `Tarif A : ${fr(t.priseEnCharge)} + 10 × ${fr(t.kmA)}`, ex1],
            ["10 km dans Paris, un vendredi à 22 h", `Tarif B : ${fr(t.priseEnCharge)} + 10 × ${fr(t.kmB)}`, ex2],
            ["25 km en banlieue la nuit, 5 passagers", `Tarif C : ${fr(t.priseEnCharge)} + 25 × ${fr(t.kmC)} + ${fr(t.extraPassenger)}`, ex3],
          ].map(([title, calc, v]) => (
            <div key={title as string} className="in-view card p-6">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-xs text-ink-400">{calc}</p>
              <p className="mt-3 font-display text-3xl text-gold-400">≈ {eur(Math.max(t.minimumFare, v as number))}</p>
              <p className="mt-1 text-xs text-ink-400">hors ralentissements</p>
            </div>
          ))}
        </div>

        <div className="in-view card p-6 sm:p-8">
          <h2 className="font-display text-3xl text-white">Forfaits aéroports : un prix fixe</h2>
          <p className="mt-3 text-ink-300">Entre Paris intra-muros et les aéroports, pas de compteur : le prix est fixé à l&apos;avance, bagages compris, même dans les embouteillages.</p>
          <ul className="mt-4 grid gap-2 text-ink-300 sm:grid-cols-2">
            <li>Roissy-CDG ↔ Paris rive droite : <strong className="text-white">{eur(t.cdgRiveDroite)}</strong></li>
            <li>Roissy-CDG ↔ Paris rive gauche : <strong className="text-white">{eur(t.cdgRiveGauche)}</strong></li>
            <li>Orly ↔ Paris rive droite : <strong className="text-white">{eur(t.orlyRiveDroite)}</strong></li>
            <li>Orly ↔ Paris rive gauche : <strong className="text-white">{eur(t.orlyRiveGauche)}</strong></li>
          </ul>
          <p className="mt-4 text-sm text-ink-400">La rive gauche correspond aux 5e, 6e, 7e, 13e, 14e et 15e arrondissements. Au départ ou à destination de la banlieue, et pour Beauvais, la course est au compteur.</p>
        </div>

        <div className="in-view space-y-4">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Questions fréquentes</h2>
          {faq.map(([q, a]) => (
            <details key={q} className="card group p-5">
              <summary className="cursor-pointer list-none font-semibold text-white">{q}</summary>
              <p className="mt-3 leading-relaxed text-ink-300">{a}</p>
            </details>
          ))}
        </div>

        <p className="text-xs text-ink-400">
          Estimation indicative calculée avec les tarifs réglementés en vigueur et l&apos;itinéraire de l&apos;IGN. Le prix de la course est celui affiché par le taximètre (ou le forfait aéroport).
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={SITE.phoneHref} className="btn-call"><IconPhone size={18} /> {SITE.phoneDisplay}</a>
          <Link href="/#reserver" className="btn-primary">Réserver un van 7 places</Link>
          <Link href="/tarifs" className="btn-ghost">Tarifs & paiement</Link>
        </div>
      </section>
    </>
  );
}
