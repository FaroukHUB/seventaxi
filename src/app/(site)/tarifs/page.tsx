import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";
import { eur } from "@/lib/format";
import { IconCard, IconPhone } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tarifs & paiement – Forfaits aéroports Paris, supplément passagers",
  description: "Tarifs taxi réglementés par la Préfecture de Police de Paris, forfaits officiels Roissy-CDG et Orly, supplément à partir du 5e passager. Paiement CB, sans contact, espèces ou en ligne.",
  alternates: { canonical: "/tarifs" },
};
export const dynamic = "force-dynamic";

export default async function Tarifs() {
  const { tariffs: t } = await getSettings();
  const rows = [
    ["Roissy-CDG ↔ Paris rive droite", t.cdgRiveDroite],
    ["Roissy-CDG ↔ Paris rive gauche", t.cdgRiveGauche],
    ["Orly ↔ Paris rive droite", t.orlyRiveDroite],
    ["Orly ↔ Paris rive gauche", t.orlyRiveGauche],
  ] as const;
  const pay = ["CB", "Visa", "Mastercard", "Apple Pay", "Google Pay", "Sans contact", "Espèces", "Paiement en ligne sécurisé"];

  return (
    <>
      <PageHeader kicker="Tarifs & paiement" title="Des prix clairs et réglementés" text="Les taxis parisiens appliquent les tarifs fixés par la Préfecture de Police de Paris. Pas de surprise, pas de majoration cachée." />
      <section className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6">
        <div className="in-view card overflow-hidden">
          <div className="border-b border-white/5 p-6 sm:p-8">
            <h2 className="font-display text-3xl text-white">Forfaits officiels aéroports Paris</h2>
            <p className="mt-2 text-sm text-ink-400">Prix fixe pour Paris intra-muros, bagages inclus, quel que soit le temps de trajet.</p>
          </div>
          <table className="w-full text-left">
            <tbody>
              {rows.map(([l, v]) => (
                <tr key={l} className="border-b border-white/5 last:border-0">
                  <td className="px-6 py-4 text-ink-300 sm:px-8">{l}</td>
                  <td className="px-6 py-4 text-right font-display text-3xl text-white sm:px-8">{eur(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="in-view card p-6 sm:p-8">
            <h2 className="font-display text-3xl text-white">Supplément passagers</h2>
            <p className="mt-3 text-ink-300">
              Conformément à la réglementation taxi en vigueur, un supplément de <strong className="text-white">{eur(t.extraPassenger)}</strong> s&apos;applique
              par passager <strong className="text-white">à partir du 5e passager</strong>, y compris sur les forfaits aéroports.
            </p>
            <p className="mt-3 text-sm text-ink-400">Exemple : 7 passagers Roissy-CDG → Paris rive droite = {eur(t.cdgRiveDroite)} + 3 × {eur(t.extraPassenger)} = <strong className="text-white">{eur(t.cdgRiveDroite + 3 * t.extraPassenger)}</strong>. Moins cher que deux taxis !</p>
          </div>
          <div className="in-view card p-6 sm:p-8">
            <h2 className="font-display text-3xl text-white">Autres trajets</h2>
            <p className="mt-3 text-ink-300">
              Hors forfaits, le prix est calculé au taximètre selon le tarif préfectoral (A, B ou C selon l&apos;heure et la zone). Minimum de course : {eur(t.minimumFare)}.
            </p>
            <p className="mt-3 text-sm text-ink-400">Tarif A : {eur(t.kmA)}/km · B : {eur(t.kmB)}/km · C : {eur(t.kmC)}/km · prise en charge {eur(t.priseEnCharge)}.</p>
            <Link href="/simulateur-prix-taxi" className="btn-primary mt-5 inline-flex">Simuler le prix de mon trajet</Link>
          </div>
        </div>

        <div className="in-view card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-3xl text-white"><IconCard /> Moyens de paiement acceptés</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {pay.map((p) => (
              <li key={p} className="border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white">{p}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-400">
            Payez à bord, ou en ligne lors de la réservation via un lien de paiement sécurisé. Une facture ou un reçu vous est remis pour chaque course.
          </p>
        </div>

        <p className="text-xs text-ink-400">Tarifs indicatifs selon l&apos;arrêté préfectoral en vigueur, susceptibles d&apos;évoluer à chaque révision annuelle.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={SITE.phoneHref} className="btn-call"><IconPhone size={18} /> Demander un devis : {SITE.phoneDisplay}</a>
          <Link href="/#reserver" className="btn-primary">Réserver en ligne</Link>
        </div>
      </section>
    </>
  );
}
