import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { createInvoiceFromBooking, deleteBooking, markPaid, markUnpaid, setBookingStatus, updateBooking } from "@/app/admin/actions";
import { eur, fDate, fDateTime, parisParts, PAY_METHODS, SOURCES, STATUS } from "@/lib/format";
import { estimatedDuration } from "@/lib/pricing";
import { estimateTrip } from "@/lib/trip";
import { getSettings } from "@/lib/settings";
import { whatsappLink } from "@/lib/site";
import { PayBadge, Section, StatusBadge } from "@/components/admin/ui";
import { PaymentLinkButton } from "@/components/admin/PaymentLinkButton";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { IconNav, IconPhone, IconPlane, IconReceipt, IconWhatsApp } from "@/components/icons";

export const metadata = { title: "Réservation" };

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [b, s] = await Promise.all([
    db.booking.findUnique({ where: { id }, include: { invoices: true, customer: { include: { _count: { select: { bookings: true } } } } } }),
    getSettings(),
  ]);
  if (!b) notFound();
  const p = parisParts(b.date);
  const est = await estimateTrip({
    pickup: b.pickup, dropoff: b.dropoff, date: p.ymd, time: p.hm, passengers: b.passengers,
    booking: b.date.getTime() - b.createdAt.getTime() < 60 * 60_000 ? "IMMEDIATE" : "ADVANCE",
    tariffs: s.tariffs,
  });
  const fixed = est.type === "FORFAIT" ? est.amount : null;
  const when = fDateTime(b.date);
  const phoneWa = b.phone.replace(/^\+/, "");
  const priceTxt = b.price ? eur(b.price) : fixed ? eur(fixed) : est.low ? `environ ${est.low} à ${est.high} € au compteur` : "au compteur";

  const templates = [
    ["Confirmer", `Bonjour ${b.name}, c'est Seven Taxi. Votre course ${b.ref} est confirmée : ${when}, ${b.pickup} → ${b.dropoff}, ${b.passengers} passager(s). Prix : ${priceTxt}. Van Peugeot noir. À bientôt !`],
    ["En route", `Bonjour ${b.name}, votre chauffeur Seven Taxi est en route. Arrivée prévue dans environ 15 minutes.`],
    ["Arrivé", `Bonjour ${b.name}, votre van Seven Taxi (Peugeot noir) vous attend${b.nameBoard ? " avec une pancarte à votre nom" : ""}. À tout de suite !`],
    ...(b.paymentLink ? [["Lien de paiement", `Bonjour ${b.name}, voici le lien de paiement sécurisé pour votre course ${b.ref} (${priceTxt}) : ${b.paymentLink}`]] : []),
    ["Avis Google", `Merci ${b.name} d'avoir voyagé avec Seven Taxi ! Si vous êtes satisfait, un avis Google nous aiderait beaucoup : [lien de votre fiche Google]`],
  ];

  const statusFlow = ["NOUVELLE", "CONFIRMEE", "EN_COURS", "TERMINEE"];
  const endEstimate = new Date(b.date.getTime() + estimatedDuration(b.pickup, b.dropoff) * 60000);
  const conflicts = await db.booking.findMany({
    where: { id: { not: b.id }, status: { in: ["NOUVELLE", "CONFIRMEE", "EN_COURS"] }, date: { gte: new Date(b.date.getTime() - 3 * 3600000), lte: new Date(endEstimate.getTime() + 20 * 60000) } },
  });
  const realConflicts = conflicts.filter((o) => {
    const oEnd = o.date.getTime() + (estimatedDuration(o.pickup, o.dropoff) + 20) * 60000;
    return o.date.getTime() < endEstimate.getTime() + 20 * 60000 && oEnd > b.date.getTime();
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/reservations" className="text-xs text-ink-400 hover:text-white">← Réservations</Link>
          <h1 className="mt-1 font-display text-4xl text-white">{b.name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-400">
            {b.ref} · {SOURCES[b.source]} · reçue le {fDate(b.createdAt)} <StatusBadge status={b.status} /> <PayBadge status={b.paymentStatus} />
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`tel:${b.phone}`} className="btn-call !py-2.5"><IconPhone size={16} /> Appeler</a>
          <a href={`https://waze.com/ul?q=${encodeURIComponent(b.pickup)}&navigate=yes`} target="_blank" rel="noopener" className="btn-ghost !py-2.5"><IconNav size={16} /> Waze</a>
          <a href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(b.pickup)}&destination=${encodeURIComponent(b.dropoff)}`} target="_blank" rel="noopener" className="btn-ghost !py-2.5">Itinéraire</a>
        </div>
      </div>

      {realConflicts.length > 0 && (
        <div className="border-l-2 border-rose-400 bg-ink-900 px-4 py-3 text-sm text-rose-200">
          Conflit de planning possible avec {realConflicts.map((c) => (
            <Link key={c.id} href={`/admin/reservations/${c.id}`} className="underline">{c.ref} ({fDateTime(c.date)})</Link>
          ))}
        </div>
      )}

      {/* Progression */}
      <div className="card flex flex-wrap items-center gap-2 p-3">
        {statusFlow.map((st, i) => {
          const reached = statusFlow.indexOf(b.status) >= i;
          return (
            <form key={st} action={setBookingStatus.bind(null, b.id, st)} className="flex items-center gap-2">
              {i > 0 && <span className={`h-px w-6 ${reached ? "bg-gold-500" : "bg-white/10"}`} />}
              <button className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${b.status === st ? "bg-gold-500 text-ink-950" : reached ? "text-gold-300" : "text-ink-400 hover:text-white"}`}>
                {STATUS[st].label}
              </button>
            </form>
          );
        })}
        <form action={setBookingStatus.bind(null, b.id, "ANNULEE")} className="ml-auto">
          <button className={`px-3 py-1.5 text-xs ${b.status === "ANNULEE" ? "bg-white/10 text-white" : "text-ink-400 hover:text-rose-300"}`}>Annuler la course</button>
        </form>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {/* Détails éditables */}
          <Section title="Course">
            <form action={updateBooking.bind(null, b.id)} className="grid gap-4 p-5 sm:grid-cols-2">
              <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
                <div><label className="label">Départ</label><input name="pickup" defaultValue={b.pickup} className="field-sm" /></div>
                <div><label className="label">Arrivée</label><input name="dropoff" defaultValue={b.dropoff} className="field-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Date</label><input type="date" name="date" defaultValue={p.ymd} className="field-sm" /></div>
                <div><label className="label">Heure</label><input type="time" name="time" defaultValue={p.hm} className="field-sm" /></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="label">Pax</label><input type="number" min={1} max={7} name="passengers" defaultValue={b.passengers} className="field-sm" /></div>
                <div><label className="label">Bagages</label><input type="number" min={0} name="luggage" defaultValue={b.luggage} className="field-sm" /></div>
                <div><label className="label">Km</label><input name="distanceKm" defaultValue={b.distanceKm ?? ""} className="field-sm" /></div>
              </div>
              <div>
                <label className="label">Vol / train</label>
                <div className="flex gap-2">
                  <input name="flightNumber" defaultValue={b.flightNumber ?? ""} className="field-sm" />
                  {b.flightNumber && (
                    <a href={`https://www.flightradar24.com/data/flights/${b.flightNumber.replace(/\s/g, "").toLowerCase()}`} target="_blank" rel="noopener" className="btn-sm shrink-0" title="Suivre le vol"><IconPlane size={14} /></a>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Prix TTC (€)</label>
                  <input name="price" inputMode="decimal" defaultValue={b.price ?? fixed ?? ""} className="field-sm" />
                </div>
                <div>
                  <label className="label">Type</label>
                  <select name="priceType" defaultValue={b.priceType ?? est.type} className="field-sm">
                    <option value="FORFAIT">Forfait</option><option value="COMPTEUR">Compteur</option><option value="DEVIS">Devis</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Mode de paiement prévu</label>
                <select name="paymentMode" defaultValue={b.paymentMode} className="field-sm">
                  <option value="A_BORD">À bord</option><option value="EN_LIGNE">En ligne</option>
                </select>
              </div>
              <div>
                <label className="label">Lien de paiement</label>
                <input name="paymentLink" defaultValue={b.paymentLink ?? ""} placeholder="https://…" className="field-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Notes internes</label>
                <textarea name="internalNotes" rows={2} defaultValue={b.internalNotes ?? ""} className="field-sm" />
              </div>
              <label className="flex items-center gap-2 text-sm text-ink-300"><input type="checkbox" name="priority" defaultChecked={b.priority} className="accent-gold-500" /> Prioritaire</label>
              <div className="flex justify-end"><button className="btn-primary !py-2.5">Enregistrer</button></div>
            </form>
            <div className="border-t border-white/[0.07] px-5 py-3 text-xs text-ink-400">
              Estimation automatique : <span className="text-ink-300">{est.label}{fixed ? ` — ${eur(fixed)}` : ""}</span>. {est.detail}
              {est.lines && (
                <ul className="mt-2 space-y-0.5">
                  {est.lines.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4"><span>{l.label}</span><span className="text-ink-300">{l.value != null ? eur(l.value) : l.note}</span></li>
                  ))}
                </ul>
              )}
            </div>
          </Section>

          <Section title="Demande du client">
            <dl className="grid gap-x-6 gap-y-3 p-5 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-ink-400">Téléphone</dt><dd className="text-white">{b.phone}</dd></div>
              <div><dt className="text-xs text-ink-400">E-mail</dt><dd className="text-white">{b.email || "—"}</dd></div>
              {b.hotelName && <div><dt className="text-xs text-ink-400">Hôtel / entreprise</dt><dd className="text-white">{b.hotelName}{b.roomNumber ? ` · ch. ${b.roomNumber}` : ""}</dd></div>}
              <div><dt className="text-xs text-ink-400">Options</dt><dd className="text-white">{[b.nameBoard && "Pancarte nominative", b.childSeat && "Siège enfant", b.pmr && "Fauteuil roulant (rampe)"].filter(Boolean).join(", ") || "—"}</dd></div>
              {b.notes && <div className="sm:col-span-2"><dt className="text-xs text-ink-400">Précisions</dt><dd className="whitespace-pre-line text-white">{b.notes}</dd></div>}
              {b.customer && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-ink-400">Fiche client</dt>
                  <dd><Link href={`/admin/clients/${b.customer.id}`} className="text-gold-400 hover:text-gold-300">{b.customer.name} · {b.customer._count.bookings} course(s) au total →</Link></dd>
                </div>
              )}
            </dl>
          </Section>
        </div>

        <div className="space-y-6">
          {/* Paiement */}
          <Section title="Encaissement">
            <div className="space-y-4 p-5">
              {b.paymentStatus === "PAYE" ? (
                <div className="flex items-center justify-between">
                  <p className="text-sm text-emerald-300">Payé {b.price ? eur(b.price) : ""} · {PAY_METHODS[b.paymentMethod ?? ""] ?? b.paymentMethod} · {b.paidAt ? fDate(b.paidAt) : ""}</p>
                  <form action={markUnpaid.bind(null, b.id)}><button className="text-xs text-ink-400 hover:text-white">Annuler</button></form>
                </div>
              ) : (
                <form action={markPaid.bind(null, b.id)} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                  <input name="amount" inputMode="decimal" defaultValue={b.price ?? fixed ?? ""} placeholder="Montant" className="field-sm" />
                  <select name="method" defaultValue={b.paymentMode === "EN_LIGNE" ? "EN_LIGNE" : "CB"} className="field-sm">
                    {Object.entries(PAY_METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  <button className="btn-sm !border-emerald-500/50 !text-emerald-300">Encaissé</button>
                </form>
              )}
              <PaymentLinkButton id={b.id} existing={b.paymentLink} />
            </div>
          </Section>

          {/* Documents */}
          <Section title="Facture & reçu">
            <div className="space-y-3 p-5">
              {b.invoices.map((i) => (
                <Link key={i.id} href={`/admin/factures/${i.id}`} className="flex items-center justify-between border border-white/10 px-3 py-2 text-sm hover:border-gold-700">
                  <span className="flex items-center gap-2 text-white"><IconReceipt size={16} className="text-gold-400" /> {i.kind === "RECU" ? "Reçu" : "Facture"} {i.number}</span>
                  <span className="text-ink-400">{eur(i.totalTTC)}</span>
                </Link>
              ))}
              {b.price ? (
                <div className="grid grid-cols-2 gap-2">
                  <form action={createInvoiceFromBooking.bind(null, b.id, "FACTURE")}><button className="btn-sm w-full">+ Facture</button></form>
                  <form action={createInvoiceFromBooking.bind(null, b.id, "RECU")}><button className="btn-sm w-full">+ Reçu</button></form>
                </div>
              ) : (
                null
              )}
            </div>
          </Section>

          {/* Messages WhatsApp prêts à l'emploi */}
          <Section title="Messages WhatsApp">
            <div className="flex flex-wrap gap-2 p-5">
              {templates.map(([label, text]) => (
                <a key={label} href={whatsappLink(text, phoneWa)} target="_blank" rel="noopener" className="btn-sm">
                  <IconWhatsApp size={14} /> {label}
                </a>
              ))}
            </div>
          </Section>

          <form action={deleteBooking.bind(null, b.id)} className="text-right">
            <ConfirmButton message="Supprimer définitivement cette réservation ? (si une facture existe, elle sera seulement annulée)" className="text-xs text-ink-400 hover:text-rose-300">
              Supprimer la réservation
            </ConfirmButton>
          </form>
        </div>
      </div>
    </div>
  );
}
