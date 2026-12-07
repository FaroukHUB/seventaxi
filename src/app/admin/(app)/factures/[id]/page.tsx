import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { cancelInvoice, setInvoicePaid } from "@/app/admin/actions";
import { eur, fDate, PAY_METHODS } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import type { InvoiceLine } from "@/lib/invoices";
import { whatsappLink } from "@/lib/site";
import { PrintButton } from "@/components/admin/PrintButton";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export const metadata = { title: "Document" };

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [inv, s] = await Promise.all([db.invoice.findUnique({ where: { id }, include: { booking: true } }), getSettings()]);
  if (!inv) notFound();
  const lines = JSON.parse(inv.lines) as InvoiceLine[];
  const c = s.company;
  const isRecu = inv.kind === "RECU";
  const franchise = inv.vatRate === 0;
  const title = isRecu ? "Reçu" : "Facture";
  const phone = inv.booking?.phone?.replace(/^\+/, "");
  const mailBody = `Bonjour,\n\nVeuillez trouver ci-joint votre ${title.toLowerCase()} ${inv.number} d'un montant de ${eur(inv.totalTTC)}.\n\nMerci de votre confiance,\n${c.tradeName}\n${c.phone}`;

  return (
    <div>
      {/* Barre d'actions */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/factures" className="text-xs text-ink-400 hover:text-white">← Factures & reçus</Link>
          <h1 className="font-display text-3xl text-white">{title} {inv.number}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <PrintButton />
          {inv.clientEmail && (
            <a href={`mailto:${inv.clientEmail}?subject=${encodeURIComponent(`${title} ${inv.number} – ${c.tradeName}`)}&body=${encodeURIComponent(mailBody)}`} className="btn-ghost !py-2.5">E-mail</a>
          )}
          {phone && <a href={whatsappLink(`Bonjour, voici votre ${title.toLowerCase()} ${inv.number} (${eur(inv.totalTTC)}). Je vous l'envoie en PDF juste après. Merci !`, phone)} target="_blank" rel="noopener" className="btn-ghost !py-2.5">WhatsApp</a>}
          {inv.bookingId && <Link href={`/admin/reservations/${inv.bookingId}`} className="btn-ghost !py-2.5">Course</Link>}
        </div>
      </div>
      {inv.status === "EMISE" && (
        <form action={setInvoicePaid.bind(null, inv.id)} className="no-print mb-6 flex flex-wrap items-center gap-2 border-l-2 border-amber-400 bg-ink-900 px-4 py-3">
          <span className="mr-auto text-sm text-amber-200">En attente de paiement{inv.dueDate ? ` · échéance ${fDate(inv.dueDate)}` : ""}</span>
          <select name="method" defaultValue="VIREMENT" className="field-sm !w-auto">
            {Object.entries(PAY_METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn-sm !border-emerald-500/50 !text-emerald-300">Marquer payée</button>
        </form>
      )}

      {/* Document imprimable (format A4) */}
      <article className="mx-auto max-w-[800px] bg-white p-8 text-[13px] leading-relaxed text-neutral-800 sm:p-12 print:max-w-none print:p-0">
        {inv.status === "ANNULEE" && <p className="mb-6 border border-red-300 bg-red-50 px-3 py-2 text-center text-sm font-semibold uppercase tracking-widest text-red-700">Document annulé</p>}
        <header className="flex flex-wrap justify-between gap-6 border-b border-neutral-200 pb-6">
          <div>
            <p className="text-xl font-bold uppercase tracking-[0.14em] text-[#9c7a2e]">{c.tradeName}</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">Your Paris Ride</p>
            <p className="mt-3 whitespace-pre-line text-neutral-600">
              {c.legalName !== c.tradeName ? `${c.legalName}\n` : ""}{c.address}
              {`\nTél. ${c.phone} · ${c.email}`}
              {c.siret ? `\nSIRET ${c.siret}` : ""}{c.vatNumber ? ` · TVA ${c.vatNumber}` : ""}
              {c.licence ? `\nAutorisation de stationnement ${c.licence}` : ""}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-light uppercase tracking-[0.2em] text-neutral-900">{title}</p>
            <p className="mt-2 font-semibold">N° {inv.number}</p>
            <p className="text-neutral-600">Date : {fDate(inv.issuedAt)}</p>
            {inv.dueDate && !isRecu && <p className="text-neutral-600">Échéance : {fDate(inv.dueDate)}</p>}
            {inv.booking && <p className="text-neutral-600">Réf. course : {inv.booking.ref}</p>}
          </div>
        </header>

        <section className="mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">{isRecu ? "Reçu de" : "Facturé à"}</p>
          <p className="mt-1 font-semibold text-neutral-900">{inv.clientCompany || inv.clientName}</p>
          {inv.clientCompany && <p>{inv.clientName}</p>}
          {inv.clientAddress && <p className="whitespace-pre-line">{inv.clientAddress}</p>}
          {inv.clientSiret && <p>SIRET {inv.clientSiret}</p>}
          {inv.clientEmail && <p className="text-neutral-600">{inv.clientEmail}</p>}
        </section>

        <table className="mt-8 w-full">
          <thead>
            <tr className="border-b-2 border-neutral-900 text-left text-[10px] uppercase tracking-[0.16em]">
              <th className="py-2">Désignation</th><th className="py-2 text-right">Qté</th><th className="whitespace-nowrap py-2 pl-6 text-right">PU TTC</th><th className="whitespace-nowrap py-2 pl-6 text-right">Total TTC</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={i} className="border-b border-neutral-200 align-top">
                <td className="py-2.5 pr-4">{l.label}</td>
                <td className="py-2.5 pl-4 text-right">{l.qty}</td>
                <td className="whitespace-nowrap py-2.5 pl-6 text-right">{eur(l.unitTTC)}</td>
                <td className="whitespace-nowrap py-2.5 pl-6 text-right">{eur(l.qty * l.unitTTC)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex justify-end">
          <dl className="w-64 space-y-1">
            {!franchise && <>
              <div className="flex justify-between"><dt>Total HT</dt><dd>{eur(inv.totalHT)}</dd></div>
              <div className="flex justify-between"><dt>TVA {inv.vatRate} %</dt><dd>{eur(inv.totalVAT)}</dd></div>
            </>}
            <div className="flex justify-between border-t-2 border-neutral-900 pt-2 text-base font-bold text-neutral-900"><dt>Total TTC</dt><dd>{eur(inv.totalTTC)}</dd></div>
          </dl>
        </div>

        {inv.notes && <p className="mt-6 text-neutral-600">{inv.notes}</p>}

        <footer className="mt-10 space-y-1 border-t border-neutral-200 pt-4 text-[11px] text-neutral-500">
          {franchise && <p>TVA non applicable, article 293 B du CGI.</p>}
          {inv.status === "PAYEE" ? (
            <p className="font-semibold text-neutral-700">Acquitté le {inv.paidAt ? fDate(inv.paidAt) : fDate(inv.issuedAt)}{inv.paymentMethod ? ` — ${PAY_METHODS[inv.paymentMethod] ?? inv.paymentMethod}` : ""}.</p>
          ) : !isRecu && (
            <>
              <p>Paiement à {s.invoice.paymentTermsDays} jours par virement{c.iban ? ` — IBAN ${c.iban}` : ""}. Pas d&apos;escompte pour paiement anticipé.</p>
              <p>En cas de retard : pénalités au taux d&apos;intérêt légal majoré de 10 points et indemnité forfaitaire pour frais de recouvrement de 40 € (art. L.441-10 du Code de commerce).</p>
            </>
          )}
          <p>Transport de personnes par taxi — tarifs réglementés par la Préfecture de Police de Paris.</p>
          {s.invoice.footer && <p>{s.invoice.footer}</p>}
        </footer>
      </article>

      {inv.status !== "ANNULEE" && (
        <form action={cancelInvoice.bind(null, inv.id)} className="no-print mt-6 text-center">
          <ConfirmButton message="Annuler ce document ? Il restera dans la numérotation avec la mention « annulé »." className="text-xs text-ink-400 hover:text-rose-300">Annuler ce document</ConfirmButton>
        </form>
      )}
    </div>
  );
}
