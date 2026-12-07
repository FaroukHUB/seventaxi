import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { eur, fDate } from "@/lib/format";
import { Empty, Kpi, PageTitle } from "@/components/admin/ui";
import { IconPlus } from "@/components/icons";

export const metadata = { title: "Factures & reçus" };

const ST: Record<string, { label: string; cls: string }> = {
  EMISE: { label: "À payer", cls: "text-amber-300 ring-amber-400/30 bg-amber-400/10" },
  PAYEE: { label: "Payée", cls: "text-emerald-300 ring-emerald-400/30 bg-emerald-400/10" },
  ANNULEE: { label: "Annulée", cls: "text-ink-400 ring-white/10" },
};

export default async function Factures({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const where: Prisma.InvoiceWhereInput = {};
  if (sp.statut) where.status = sp.statut;
  if (sp.type) where.kind = sp.type;
  if (sp.q) where.OR = [
    { number: { contains: sp.q, mode: "insensitive" } },
    { clientName: { contains: sp.q, mode: "insensitive" } },
    { clientCompany: { contains: sp.q, mode: "insensitive" } },
  ];
  const [rows, unpaid] = await Promise.all([
    db.invoice.findMany({ where, orderBy: { issuedAt: "desc" }, take: 300 }),
    db.invoice.findMany({ where: { status: "EMISE" } }),
  ]);
  const now = new Date();
  const overdue = unpaid.filter((i) => i.dueDate && i.dueDate < now);
  const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
  const yearRows = await db.invoice.findMany({ where: { issuedAt: { gte: yearStart }, status: { not: "ANNULEE" } }, select: { totalTTC: true, totalVAT: true } });

  return (
    <>
      <PageTitle title="Factures & reçus" sub="Numérotation continue, conforme. Les factures ne se suppriment pas : elles s'annulent.">
        <a href="/api/admin/export?type=factures" className="btn-ghost !py-2.5">Export comptable</a>
        <Link href="/admin/factures/nouvelle" className="btn-call !py-2.5"><IconPlus size={16} /> Nouvelle</Link>
      </PageTitle>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Facturé cette année" value={eur(yearRows.reduce((a, i) => a + i.totalTTC, 0))} hint="TTC" />
        <Kpi label="TVA collectée" value={eur(yearRows.reduce((a, i) => a + i.totalVAT, 0))} hint="année en cours" />
        <Kpi label="En attente" value={eur(unpaid.reduce((a, i) => a + i.totalTTC, 0))} hint={`${unpaid.length} facture(s)`} href="/admin/factures?statut=EMISE" />
        <Kpi label="En retard" value={eur(overdue.reduce((a, i) => a + i.totalTTC, 0))} hint={`${overdue.length} à relancer`} />
      </div>

      <form className="mb-5 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
        <input name="q" defaultValue={sp.q} placeholder="N°, client, société…" className="field-sm" />
        <select name="type" defaultValue={sp.type ?? ""} className="field-sm"><option value="">Factures et reçus</option><option value="FACTURE">Factures</option><option value="RECU">Reçus</option></select>
        <select name="statut" defaultValue={sp.statut ?? ""} className="field-sm"><option value="">Tous statuts</option><option value="EMISE">À payer</option><option value="PAYEE">Payées</option><option value="ANNULEE">Annulées</option></select>
        <button className="btn-sm">Filtrer</button>
      </form>

      <div className="card overflow-x-auto">
        {rows.length === 0 ? <Empty>Aucun document. Créez-en un depuis une réservation ou avec « Nouvelle ».</Empty> : (
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] text-left text-[10px] uppercase tracking-[0.18em] text-ink-400">
                <th className="px-4 py-3 font-semibold">Numéro</th><th className="px-4 py-3 font-semibold">Date</th><th className="px-4 py-3 font-semibold">Client</th>
                <th className="px-4 py-3 font-semibold">Échéance</th><th className="px-4 py-3 font-semibold">Statut</th><th className="px-4 py-3 text-right font-semibold">TTC</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => {
                const late = i.status === "EMISE" && i.dueDate && i.dueDate < now;
                return (
                  <tr key={i.id} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02]">
                    <td className="px-4 py-3"><Link href={`/admin/factures/${i.id}`} className="font-medium text-white hover:text-gold-300">{i.number}</Link><span className="block text-[11px] text-ink-400">{i.kind === "RECU" ? "Reçu" : "Facture"}</span></td>
                    <td className="px-4 py-3 text-ink-300">{fDate(i.issuedAt)}</td>
                    <td className="px-4 py-3 text-white">{i.clientCompany || i.clientName}{i.clientCompany && <span className="block text-xs text-ink-400">{i.clientName}</span>}</td>
                    <td className={`px-4 py-3 ${late ? "text-rose-300" : "text-ink-400"}`}>{i.dueDate ? fDate(i.dueDate) : "—"}{late && " · retard"}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 text-[11px] ring-1 ring-inset ${ST[i.status].cls}`}>{ST[i.status].label}</span></td>
                    <td className="px-4 py-3 text-right font-medium text-white">{eur(i.totalTTC)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
