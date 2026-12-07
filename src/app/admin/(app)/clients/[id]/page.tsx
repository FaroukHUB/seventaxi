import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { saveCustomer } from "@/app/admin/actions";
import { CUSTOMER_TYPES, eur, fDate, fDateTime } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import { Kpi, PageTitle, Section, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Client" };

export default async function Client({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await db.customer.findUnique({
    where: { id },
    include: { bookings: { orderBy: { date: "desc" } }, invoices: { orderBy: { issuedAt: "desc" } } },
  });
  if (!c) notFound();
  const done = c.bookings.filter((b) => b.status === "TERMINEE");
  const ca = done.reduce((a, b) => a + (b.price ?? 0), 0);
  const unpaid = c.invoices.filter((i) => i.status === "EMISE").reduce((a, i) => a + i.totalTTC, 0);
  const routes = Object.entries(
    c.bookings.reduce<Record<string, number>>((a, b) => ((a[`${b.pickup} → ${b.dropoff}`] = (a[`${b.pickup} → ${b.dropoff}`] || 0) + 1), a), {}),
  ).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <>
      <Link href="/admin/clients" className="text-xs text-ink-400 hover:text-white">← Clients</Link>
      <PageTitle title={c.company || c.name} sub={`${CUSTOMER_TYPES[c.type]} · client depuis le ${fDate(c.createdAt)}`}>
        {c.phone && <a href={`tel:${c.phone}`} className="btn-call !py-2.5">Appeler</a>}
        {c.phone && <a href={whatsappLink(`Bonjour ${c.name}, `, c.phone.replace(/^\+/, ""))} target="_blank" rel="noopener" className="btn-ghost !py-2.5">WhatsApp</a>}
        <Link href="/admin/reservations/nouvelle" className="btn-ghost !py-2.5">Nouvelle course</Link>
      </PageTitle>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Chiffre d'affaires" value={eur(ca)} />
        <Kpi label="Courses" value={String(done.length)} hint={`${c.bookings.length} demandes`} />
        <Kpi label="Panier moyen" value={eur(done.length ? ca / done.length : 0)} />
        <Kpi label="Impayé" value={eur(unpaid)} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Section title="Historique des courses">
            <ul className="divide-y divide-white/[0.06]">
              {c.bookings.map((b) => (
                <li key={b.id}>
                  <Link href={`/admin/reservations/${b.id}`} className="flex items-center gap-4 px-5 py-3 text-sm hover:bg-white/[0.02]">
                    <span className="w-36 shrink-0 text-ink-300">{fDateTime(b.date)}</span>
                    <span className="min-w-0 flex-1 truncate text-white">{b.pickup} → {b.dropoff}</span>
                    <StatusBadge status={b.status} />
                    <span className="w-20 text-right text-white">{eur(b.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
          {c.invoices.length > 0 && (
            <Section title="Documents">
              <ul className="divide-y divide-white/[0.06]">
                {c.invoices.map((i) => (
                  <li key={i.id}><Link href={`/admin/factures/${i.id}`} className="flex justify-between px-5 py-3 text-sm hover:bg-white/[0.02]"><span className="text-white">{i.number}</span><span className="text-ink-400">{fDate(i.issuedAt)} · {eur(i.totalTTC)} · {i.status === "PAYEE" ? "payée" : i.status === "ANNULEE" ? "annulée" : "à payer"}</span></Link></li>
                ))}
              </ul>
            </Section>
          )}
        </div>
        <div className="space-y-6">
          {routes.length > 0 && (
            <Section title="Trajets habituels">
              <ul className="space-y-2 p-5 text-sm">
                {routes.map(([r, n]) => <li key={r} className="flex justify-between gap-3"><span className="truncate text-ink-300">{r}</span><span className="text-ink-400">×{n}</span></li>)}
              </ul>
            </Section>
          )}
          <Section title="Fiche">
            <form action={saveCustomer.bind(null, c.id)} className="space-y-3 p-5">
              <select name="type" defaultValue={c.type} className="field-sm">{Object.entries(CUSTOMER_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <input name="name" defaultValue={c.name} required className="field-sm" placeholder="Nom" />
              <input name="company" defaultValue={c.company ?? ""} className="field-sm" placeholder="Société / hôtel" />
              <input name="phone" defaultValue={c.phone ?? ""} className="field-sm" placeholder="Téléphone" />
              <input name="email" defaultValue={c.email ?? ""} className="field-sm" placeholder="E-mail" />
              <textarea name="address" defaultValue={c.address ?? ""} rows={2} className="field-sm" placeholder="Adresse de facturation" />
              <div className="grid grid-cols-2 gap-2">
                <input name="siret" defaultValue={c.siret ?? ""} className="field-sm" placeholder="SIRET" />
                <input name="vatNumber" defaultValue={c.vatNumber ?? ""} className="field-sm" placeholder="N° TVA" />
              </div>
              <textarea name="notes" defaultValue={c.notes ?? ""} rows={3} className="field-sm" placeholder="Notes : préférences, habitudes, code d'accès…" />
              <button className="btn-primary w-full !py-2.5">Enregistrer</button>
            </form>
          </Section>
        </div>
      </div>
    </>
  );
}
