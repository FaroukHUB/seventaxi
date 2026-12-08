import { db } from "@/lib/db";
import { addExpense, deleteExpense } from "@/app/admin/actions";
import { eur, EXPENSE_CATS, fDate, parisMonthStart, parisParts } from "@/lib/format";
import { Empty, Kpi, PageTitle, Section } from "@/components/admin/ui";

export const metadata = { title: "Dépenses" };

export default async function Depenses() {
  const yearAgo = parisMonthStart(-11);
  const monthStart = parisMonthStart(0);
  const [rows, doneMonth] = await Promise.all([
    db.expense.findMany({ where: { date: { gte: yearAgo } }, orderBy: { date: "desc" } }),
    db.booking.findMany({ where: { status: "TERMINEE", date: { gte: monthStart } }, select: { price: true } }),
  ]);
  const month = rows.filter((e) => e.date >= monthStart);
  const totalMonth = month.reduce((a, e) => a + e.amount, 0);
  const caMonth = doneMonth.reduce((a, b) => a + (b.price ?? 0), 0);
  const byCat = Object.entries(
    rows.reduce<Record<string, number>>((a, e) => ((a[e.category] = (a[e.category] || 0) + e.amount), a), {}),
  ).sort((a, b) => b[1] - a[1]);
  const total12 = rows.reduce((a, e) => a + e.amount, 0);
  const h2 = rows.filter((e) => e.category === "HYDROGENE");
  const kg = h2.reduce((a, e) => a + (e.kg || 0), 0);
  const fills = h2.filter((e) => e.odometer).sort((a, b) => a.odometer! - b.odometer!);
  const km = fills.length >= 2 ? fills[fills.length - 1].odometer! - fills[0].odometer! : 0;
  const costKm = km > 0 ? fills.slice(1).reduce((a, e) => a + e.amount, 0) / km : 0;

  return (
    <>
      <PageTitle title="Dépenses" sub="Recharge électrique, entretien, assurance… pour connaître votre vrai bénéfice." />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Dépenses du mois" value={eur(totalMonth)} hint={`${month.length} ligne(s)`} />
        <Kpi label="Bénéfice du mois" value={eur(caMonth - totalMonth)} hint={`CA ${eur(caMonth)}`} />
        <Kpi label="Prix moyen du kWh" value={kg ? `${(h2.reduce((a, e) => a + e.amount, 0) / kg).toFixed(2)} €/kWh` : "—"} hint={`${kg.toFixed(1)} kWh sur 12 mois`} />
        <Kpi label="Coût énergie" value={costKm ? `${(costKm * 100).toFixed(1)} €/100km` : "—"} hint={km ? `${km.toLocaleString("fr-FR")} km suivis` : "saisissez le compteur aux pleins"} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Section title="Dernières dépenses · 12 mois">
            {rows.length === 0 ? <Empty>Aucune dépense saisie.</Empty> : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                  <tbody>
                    {rows.map((e) => (
                      <tr key={e.id} className="border-b border-white/[0.05] last:border-0">
                        <td className="px-5 py-2.5 text-ink-400">{fDate(e.date)}</td>
                        <td className="px-2 py-2.5 text-white">{EXPENSE_CATS[e.category]}</td>
                        <td className="px-2 py-2.5 text-ink-400">{e.label}{e.kg ? ` · ${e.kg} kWh` : ""}{e.odometer ? ` · ${e.odometer.toLocaleString("fr-FR")} km` : ""}</td>
                        <td className="px-2 py-2.5 text-right font-medium text-white">{eur(e.amount)}</td>
                        <td className="px-5 py-2.5 text-right">
                          <form action={deleteExpense.bind(null, e.id)}><button className="text-xs text-ink-600 hover:text-rose-300" aria-label="Supprimer">✕</button></form>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Section>
        </div>
        <div className="space-y-6">
          <Section title="Ajouter">
            <form action={addExpense} className="space-y-3 p-5">
              <div className="grid grid-cols-2 gap-2">
                <input type="date" name="date" required defaultValue={parisParts(new Date()).ymd} className="field-sm" />
                <input name="amount" required inputMode="decimal" placeholder="Montant €" className="field-sm" />
              </div>
              <select name="category" className="field-sm">{Object.entries(EXPENSE_CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <input name="label" placeholder="Libellé (station, garage…)" className="field-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input name="kg" inputMode="decimal" placeholder="kWh (recharge)" className="field-sm" />
                <input name="odometer" inputMode="numeric" placeholder="Compteur km" className="field-sm" />
              </div>
              <button className="btn-primary w-full !py-2.5">Ajouter la dépense</button>
            </form>
          </Section>
          <Section title="Répartition · 12 mois">
            {byCat.length === 0 ? <Empty>—</Empty> : (
              <ul className="space-y-3 p-5 text-sm">
                {byCat.map(([k, v]) => (
                  <li key={k}>
                    <div className="flex justify-between"><span className="text-ink-300">{EXPENSE_CATS[k]}</span><span className="text-white">{eur(v)}</span></div>
                    <div className="mt-1 h-1 bg-white/[0.05]"><div className="h-full bg-gold-500" style={{ width: `${(v / total12) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>
      </div>
    </>
  );
}
