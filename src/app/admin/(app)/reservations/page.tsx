import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { addDays, eur, fDateTime, parisDayStart, SOURCES, STATUS } from "@/lib/format";
import { Empty, PageTitle, PayBadge, StatusBadge } from "@/components/admin/ui";
import { IconPlus } from "@/components/icons";

export const metadata = { title: "Réservations" };

type SP = Promise<Record<string, string | undefined>>;

export default async function Reservations({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const where: Prisma.BookingWhereInput = {};
  if (sp.statut) where.status = sp.statut;
  if (sp.paiement) where.paymentStatus = sp.paiement;
  if (sp.source) where.source = sp.source;
  const today = parisDayStart(0);
  if (sp.periode === "avenir") where.date = { gte: today };
  if (sp.periode === "aujourdhui") where.date = { gte: today, lt: addDays(today, 1) };
  if (sp.periode === "passees") where.date = { lt: today };
  if (sp.q) {
    const q = sp.q;
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { ref: { contains: q, mode: "insensitive" } },
      { phone: { contains: q.replace(/\s/g, "") } },
      { pickup: { contains: q, mode: "insensitive" } },
      { dropoff: { contains: q, mode: "insensitive" } },
      { hotelName: { contains: q, mode: "insensitive" } },
      { flightNumber: { contains: q, mode: "insensitive" } },
    ];
  }
  const upcomingFirst = sp.periode === "avenir" || sp.statut === "NOUVELLE" || sp.statut === "CONFIRMEE";
  const [rows, counts] = await Promise.all([
    db.booking.findMany({ where, orderBy: { date: upcomingFirst ? "asc" : "desc" }, take: 200 }),
    db.booking.groupBy({ by: ["status"], _count: true }),
  ]);
  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const total = rows.reduce((a, b) => a + (b.status !== "ANNULEE" ? b.price ?? 0 : 0), 0);

  const link = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/admin/reservations${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageTitle title="Réservations" sub={`${rows.length} résultat(s) · ${eur(total)}`}>
        <a href={`/api/admin/export?type=reservations`} className="btn-ghost !py-2.5">Export CSV</a>
        <Link href="/admin/reservations/nouvelle" className="btn-call !py-2.5"><IconPlus size={16} /> Nouvelle</Link>
      </PageTitle>

      {/* Onglets de statut */}
      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-white/[0.07]">
        {[["", "Toutes"], ...Object.entries(STATUS).map(([k, v]) => [k, v.label])].map(([k, label]) => (
          <Link
            key={k}
            href={link({ statut: k || undefined })}
            className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm ${(sp.statut ?? "") === k ? "border-gold-500 text-white" : "border-transparent text-ink-400 hover:text-white"}`}
          >
            {label}{k && <span className="ml-1.5 text-xs text-ink-400">{countOf(k)}</span>}
          </Link>
        ))}
      </div>

      <form className="mb-5 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto_auto]">
        {sp.statut && <input type="hidden" name="statut" value={sp.statut} />}
        <input name="q" defaultValue={sp.q} placeholder="Rechercher : nom, réf., téléphone, adresse, vol, hôtel…" className="field-sm" />
        <select name="periode" defaultValue={sp.periode ?? ""} className="field-sm">
          <option value="">Toutes dates</option>
          <option value="aujourdhui">Aujourd&apos;hui</option>
          <option value="avenir">À venir</option>
          <option value="passees">Passées</option>
        </select>
        <select name="paiement" defaultValue={sp.paiement ?? ""} className="field-sm">
          <option value="">Tout paiement</option>
          <option value="NON_PAYE">Non payé</option>
          <option value="LIEN_ENVOYE">Lien envoyé</option>
          <option value="PAYE">Payé</option>
        </select>
        <select name="source" defaultValue={sp.source ?? ""} className="field-sm">
          <option value="">Toutes origines</option>
          {Object.entries(SOURCES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button className="btn-sm">Filtrer</button>
      </form>

      <div className="card overflow-x-auto">
        {rows.length === 0 ? <Empty>Aucune réservation.</Empty> : (
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] text-left text-[10px] uppercase tracking-[0.18em] text-ink-400">
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Client</th>
                <th className="px-4 py-3 font-semibold">Trajet</th>
                <th className="px-4 py-3 font-semibold">Pax</th>
                <th className="px-4 py-3 font-semibold">Statut</th>
                <th className="px-4 py-3 font-semibold">Paiement</th>
                <th className="px-4 py-3 text-right font-semibold">Prix</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id} className="border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.02]">
                  <td className="whitespace-nowrap px-4 py-3">
                    <Link href={`/admin/reservations/${b.id}`} className="block">
                      <span className="text-white">{fDateTime(b.date)}</span>
                      <span className="block text-xs text-ink-400">{b.ref}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/reservations/${b.id}`} className="block">
                      <span className="text-white">{b.name}</span>
                      {b.priority && <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-gold-400">Prio</span>}
                      <span className="block text-xs text-ink-400">{b.hotelName || SOURCES[b.source]}</span>
                    </Link>
                  </td>
                  <td className="max-w-[320px] px-4 py-3">
                    <span className="block truncate text-ink-300">{b.pickup}</span>
                    <span className="block truncate text-xs text-ink-400">→ {b.dropoff}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-300">{b.passengers}<span className="text-ink-400"> / {b.luggage}</span></td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3"><PayBadge status={b.paymentStatus} /><span className="block text-[11px] text-ink-400">{b.paymentMode === "EN_LIGNE" ? "En ligne" : "À bord"}</span></td>
                  <td className="px-4 py-3 text-right font-medium text-white">{b.price ? eur(b.price) : <span className="text-ink-400">{b.estimate ? `~${eur(b.estimate)}` : "—"}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
