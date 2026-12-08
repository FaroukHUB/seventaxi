import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LANDING } from "@/lib/landing";
import { PageHeader } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";
import { IconBuilding, IconCastle, IconCheck, IconPhone, IconPlane, IconWheelchair } from "@/components/icons";

export const metadata: Metadata = {
  title: "Services – Transferts aéroports, groupes, hôtels, excursions",
  description:
    "Taxi groupe Roissy CDG, Orly, Beauvais et gares parisiennes en van 7 places. Partenariats hôtels et entreprises à Bezons, La Défense, Paris. Excursions Disneyland, Versailles. Transport PMR.",
  alternates: { canonical: "/services" },
};
export const dynamic = "force-dynamic";

export default async function Services() {
  const s = await getSettings();
  const blocks = [
    {
      icon: IconPlane,
      title: "Transferts aéroports & gares",
      sub: "Spécial groupes & bagages",
      text: "Roissy-Charles de Gaulle, Orly, Beauvais et toutes les gares parisiennes (Nord, Est, Lyon, Montparnasse, Saint-Lazare, Austerlitz). Plus besoin de commander deux voitures : tout le groupe et les valises voyagent ensemble.",
      points: ["Accueil avec pancarte nominative", "Suivi du vol ou du train en temps réel", "Espace généreux pour les bagages", "Forfaits officiels aéroports Paris"],
    },
    {
      icon: IconBuilding,
      title: "Partenariats hôtels & entreprises",
      sub: "Bezons · La Défense · Paris",
      text: "Mise à disposition pour séminaires, délégations, roadshows et clients d'hôtels. Vos réceptionnistes réservent en priorité et vous recevez une facture détaillée, idéale pour les notes de frais.",
      points: ["Réservation prioritaire pour les réceptions", "Facturation mensuelle possible", "Facture détaillée avec TVA", "Mise à disposition à l'heure"],
    },
    {
      icon: IconCastle,
      title: "Excursions & longues distances",
      sub: "Loisirs et voyages en groupe",
      text: "Disneyland Paris, Château de Versailles, Giverny, Champagne… et déplacements toutes distances en France, sur devis.",
      points: ["Disneyland Paris en famille", "Versailles, Fontainebleau, Giverny", "Devis gratuit longue distance", "Sièges enfants sur demande"],
    },
    ...(s.features.pmrEnabled
      ? [{
          icon: IconWheelchair,
          title: "Transport PMR",
          sub: "Personnes à mobilité réduite",
          text: "Van spécialement aménagé pour le Transport de Personnes à Mobilité Réduite (TPMR). Grâce au plancher surbaissé et à la rampe d'accès antidérapante, l'embarquement en fauteuil roulant (manuel ou électrique) se fait directement par l'arrière, en douceur. Le fauteuil est maintenu par un système d'ancrage homologué 4 points, avec une ceinture de sécurité dédiée. Capacité : 1 passager en fauteuil roulant + jusqu'à 5 accompagnants, ou jusqu'à 7 passagers assis sans fauteuil.",
          points: ["Rampe arrière antidérapante et plancher surbaissé", "Ancrage homologué 4 points + ceinture dédiée", "Fauteuil manuel ou électrique", "1 fauteuil + 5 accompagnants", "Gares, aéroports (Roissy-CDG, Orly), rendez-vous médicaux"],
        }]
      : []),
  ];

  return (
    <>
      <PageHeader kicker="Nos services" title="Un van 7 places pour chaque trajet" text="Aéroports, gares, groupes, hôtels, entreprises et excursions — à Paris, Bezons, La Défense et dans toute l'Île-de-France, 24h/24." />
      <section className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6">
        {blocks.map((b, i) => (
          <article key={b.title} className="in-view card grid gap-8 p-6 sm:p-10 lg:grid-cols-[auto_1fr_1fr]">
            <span className="grid size-14 place-items-center border border-gold-700 text-gold-400"><b.icon size={28} /></span>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink-400">{b.sub}</p>
              <h2 className="mt-2 font-display text-3xl text-white">{b.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-300">{b.text}</p>
            </div>
            <ul className="space-y-3 self-center">
              {b.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-ink-300">
                  <span className="grid size-6 place-items-center rounded-full bg-gold-500/15 text-gold-400"><IconCheck size={14} /></span>{p}
                </li>
              ))}
            </ul>
            {i === 3 && (
              <div className="relative aspect-[16/9] overflow-hidden lg:col-span-3">
                <Image src="/images/van-rampe-pmr.jpg" alt="Rampe d'accès arrière du van TPMR pour fauteuil roulant" fill sizes="100vw" className="object-cover" />
              </div>
            )}
          </article>
        ))}
        <div className="in-view card p-6 sm:p-10">
          <h2 className="font-display text-3xl text-white">Nos trajets en détail</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LANDING.filter((p) => !p.pmrOnly || s.features.pmrEnabled).map((p) => (
              <li key={p.slug}>
                <Link href={`/taxi/${p.slug}`} className="flex items-center justify-between gap-3 border-b border-ink-700 py-3 text-ink-300 hover:text-gold-400">
                  {p.menuLabel} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center gap-3 pt-6 text-center sm:flex-row sm:justify-center">
          <a href={SITE.phoneHref} className="btn-call"><IconPhone size={18} /> {SITE.phoneDisplay}</a>
          <Link href="/#reserver" className="btn-primary">Réserver en ligne</Link>
        </div>
      </section>
    </>
  );
}
