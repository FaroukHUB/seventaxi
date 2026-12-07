import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { CUSTOMER_TYPES, eur, fDate } from "@/lib/format";
import { saveCustomer } from "@/app/admin/actions";
import { Empty, PageTitle, Section } from "@/components/admin/ui";

export const metadata = { title: "Clients" };

export default async function Clients({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const where: Prisma.CustomerWhereInput = {};
  if (sp.type) where.type = sp.type;
  if (sp.q) where.OR = [
    { name: { contains: sp.q, mode: "insensitive" } },
    { company: { contains: sp.q, mode: "insensitive" } },
    { phone: { contains: sp.q.replace(/\s/g, "") } },
    { email: { contains: sp.q, mode: "insensitive" } },
  ];
  const customers = await db.customer.findMany({
    where,
    include: { bookings: { select: { price: true, status: true, date: true } } },
    take: 300,
  });
  const rows = customers
    .map((c) => {
      const done = c.bookings.filter((b) => b.status === "TERMINEE");
      const last = c.bookings.reduce<Date | null>((a, b) => (!a || b.date > a ? b.date : a), null);
      return { ...c, rides: done.length, ca: done.reduce((a, b) => a + (b.price ?? 0), 0), last };
    })
    .sort((a, b) => b.ca - a.ca);

  return (
    <>
      <PageTitle title="Clients" sub={`${rows.length} client(s) · classés par chiffre d'affaires`} />
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div>
          <form className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <input name="q" defaultValue={sp.q} placeholder="Nom, société, téléphone, e-mail…" className="field-sm" />
            <select name="type" defaultValue={sp.type ?? ""} className="field-sm">
              <option value="">Tous</option>
              {Object.entries(CUSTOMER_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <button className="btn-sm">Filtrer</button>
          </form>
          <div className="card overflow-x-auto">
            {rows.length === 0 ? <Empty>Aucun client.</Empty> : (
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07] text-left text-[10px] uppercase tracking-[0.18em] text-ink-400">
                    <th className="px-4 py-3 font-semibold">Client</th><th className="px-4 py-3 font-semibold">Type</th><th className="px-4 py-3 font-semibold">Contact</th>
                    <th className="px-4 py-3 font-semibold">Dernière course</th><th className="px-4 py-3 text-right font-semibold">Courses</th><th className="px-4 py-3 text-right font-semibold">CA</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.id} className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02]">
                      <td className="px-4 py-3"><Link href={`/admin/clients/${c.id}`} className="text-white hover:text-gold-300">{c.company || c.name}</Link>{c.company && <span className="block text-xs text-ink-400">{c.name}</span>}</td>
                      <td className="px-4 py-3 text-ink-300">{CUSTOMER_TYPES[c.type]}</td>
                      <td className="px-4 py-3 text-ink-400">{c.phone}<span className="block text-xs">{c.email}</span></td>
                      <td className="px-4 py-3 text-ink-400">{c.last ? fDate(c.last) : "—"}</td>
                      <td className="px-4 py-3 text-right text-ink-300">{c.rides}</td>
                      <td className="px-4 py-3 text-right font-medium text-white">{eur(c.ca)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
        <Section title="Ajouter un client">
          <form action={saveCustomer.bind(null, null)} className="space-y-3 p-5">
            <select name="type" className="field-sm">{Object.entries(CUSTOMER_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            <input name="name" required placeholder="Nom du contact *" className="field-sm" />
            <input name="company" placeholder="Hôtel / société" className="field-sm" />
            <input name="phone" placeholder="Téléphone" className="field-sm" />
            <input name="email" type="email" placeholder="E-mail" className="field-sm" />
            <input name="address" placeholder="Adresse de facturation" className="field-sm" />
            <input name="siret" placeholder="SIRET" className="field-sm" />
            <button className="btn-primary w-full !py-2.5">Ajouter</button>
          </form>
        </Section>
      </div>
    </>
  );
}
