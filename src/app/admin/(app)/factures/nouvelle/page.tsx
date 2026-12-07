import { db } from "@/lib/db";
import { createInvoiceManual, createMonthlyInvoice } from "@/app/admin/actions";
import { parisMonthStart, parisParts, PAY_METHODS } from "@/lib/format";
import { PageTitle, Section } from "@/components/admin/ui";

export const metadata = { title: "Nouveau document" };

export default async function NewInvoice() {
  const customers = await db.customer.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, company: true, type: true } });
  const pros = customers.filter((c) => c.type !== "PARTICULIER");
  const prev = parisParts(parisMonthStart(-1));
  const prevKey = `${prev.year}-${String(prev.month).padStart(2, "0")}`;

  return (
    <>
      <PageTitle title="Nouveau document" sub="Astuce : depuis une réservation, la facture ou le reçu se génère en un clic." />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Section title="Facture ou reçu libre">
          <form action={createInvoiceManual} className="grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <label className="label">Type</label>
              <select name="kind" className="field-sm"><option value="FACTURE">Facture</option><option value="RECU">Reçu (payé)</option></select>
            </div>
            <div>
              <label className="label">Client existant</label>
              <select name="customerId" className="field-sm">
                <option value="">— Saisie libre —</option>
                {customers.map((c) => <option key={c.id} value={c.id}>{c.company ? `${c.company} (${c.name})` : c.name}</option>)}
              </select>
            </div>
            <div><label className="label">Nom du client</label><input name="clientName" className="field-sm" /></div>
            <div><label className="label">Société</label><input name="clientCompany" className="field-sm" /></div>
            <div><label className="label">Adresse</label><input name="clientAddress" className="field-sm" /></div>
            <div><label className="label">E-mail</label><input name="clientEmail" type="email" className="field-sm" /></div>
            <div className="sm:col-span-2">
              <label className="label">Lignes (montants TTC)</label>
              <div className="space-y-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="grid grid-cols-[1fr_60px_100px] gap-2">
                    <input name={`label${i}`} placeholder={i === 0 ? "Course Paris → Roissy-CDG du 12/12" : "Désignation"} className="field-sm" required={i === 0} />
                    <input name={`qty${i}`} defaultValue={1} inputMode="numeric" className="field-sm" />
                    <input name={`unit${i}`} placeholder="€ TTC" inputMode="decimal" className="field-sm" required={i === 0} />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Moyen de paiement (reçu)</label>
              <select name="paymentMethod" className="field-sm"><option value="">—</option>{Object.entries(PAY_METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            </div>
            <div><label className="label">Note</label><input name="notes" className="field-sm" /></div>
            <div className="sm:col-span-2 flex justify-end"><button className="btn-call">Créer le document</button></div>
          </form>
        </Section>

        <Section title="Facture mensuelle (hôtels & entreprises)">
          <form action={createMonthlyInvoice} className="space-y-4 p-5">
            <p className="text-sm text-ink-400">Regroupe toutes les courses <strong className="text-ink-300">terminées et non facturées</strong> d&apos;un client sur un mois, en une seule facture détaillée.</p>
            <div>
              <label className="label">Client</label>
              <select name="customerId" required className="field-sm">
                {pros.length === 0 && <option value="">Aucun client hôtel / entreprise</option>}
                {pros.map((c) => <option key={c.id} value={c.id}>{c.company || c.name}</option>)}
              </select>
            </div>
            <div><label className="label">Mois</label><input type="month" name="month" defaultValue={prevKey} required className="field-sm" /></div>
            <button className="btn-primary w-full" disabled={pros.length === 0}>Générer la facture du mois</button>
          </form>
        </Section>
      </div>
    </>
  );
}
