import { getDashboard } from "@/lib/analytics";
import { eur } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { RevenueChart } from "@/components/admin/charts";
import { PageTitle, Section } from "@/components/admin/ui";

export const metadata = { title: "Rapports & export" };

export default async function Rapports() {
  const [d, s] = await Promise.all([getDashboard(), getSettings()]);
  const tot = d.months.reduce((a, m) => ({ ca: a.ca + m.ca, exp: a.exp + m.exp, rides: a.rides + m.rides }), { ca: 0, exp: 0, rides: 0 });
  const vat = s.invoice.vatMode === "FRANCHISE" ? 0 : s.invoice.vatRate;

  return (
    <>
      <PageTitle title="Rapports & export" sub="Vue mensuelle sur 12 mois et exports pour votre comptable." />
      <Section title="Chiffre d'affaires mensuel" className="mb-6">
        <div className="p-5"><RevenueChart months={d.months} goal={s.goals.monthlyRevenue} /></div>
      </Section>

      <Section title="Tableau mensuel" className="mb-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] text-left text-[10px] uppercase tracking-[0.18em] text-ink-400">
                <th className="px-5 py-3 font-semibold">Mois</th><th className="px-3 py-3 text-right font-semibold">Courses</th>
                <th className="px-3 py-3 text-right font-semibold">CA TTC</th><th className="px-3 py-3 text-right font-semibold">dont TVA {vat} %</th>
                <th className="px-3 py-3 text-right font-semibold">Dépenses</th><th className="px-5 py-3 text-right font-semibold">Résultat</th>
              </tr>
            </thead>
            <tbody>
              {[...d.months].reverse().map((m) => (
                <tr key={m.key} className="border-b border-white/[0.05]">
                  <td className="px-5 py-2.5 capitalize text-white">{m.label} {m.key.slice(0, 4)}</td>
                  <td className="px-3 py-2.5 text-right text-ink-300">{m.rides}</td>
                  <td className="px-3 py-2.5 text-right text-white">{eur(m.ca)}</td>
                  <td className="px-3 py-2.5 text-right text-ink-400">{eur(m.ca - m.ca / (1 + vat / 100))}</td>
                  <td className="px-3 py-2.5 text-right text-ink-300">{eur(m.exp)}</td>
                  <td className={`px-5 py-2.5 text-right font-medium ${m.net >= 0 ? "text-emerald-300" : "text-rose-300"}`}>{eur(m.net)}</td>
                </tr>
              ))}
              <tr className="font-semibold">
                <td className="px-5 py-3 text-white">Total 12 mois</td><td className="px-3 py-3 text-right text-white">{tot.rides}</td>
                <td className="px-3 py-3 text-right text-white">{eur(tot.ca)}</td><td className="px-3 py-3 text-right text-ink-300">{eur(tot.ca - tot.ca / (1 + vat / 100))}</td>
                <td className="px-3 py-3 text-right text-white">{eur(tot.exp)}</td><td className="px-5 py-3 text-right text-gold-300">{eur(tot.ca - tot.exp)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Exports CSV (Excel, comptable)">
        <div className="grid gap-3 p-5 sm:grid-cols-3">
          {[
            ["reservations", "Réservations", "Toutes les courses avec prix, paiement, client"],
            ["factures", "Factures & reçus", "Livre des ventes : n°, HT, TVA, TTC, statut"],
            ["depenses", "Dépenses", "Toutes les dépenses par catégorie"],
          ].map(([t, l, d2]) => (
            <a key={t} href={`/api/admin/export?type=${t}`} className="border border-white/10 p-4 transition-colors hover:border-gold-600">
              <p className="font-medium text-white">{l}</p>
              <p className="mt-1 text-xs text-ink-400">{d2}</p>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
