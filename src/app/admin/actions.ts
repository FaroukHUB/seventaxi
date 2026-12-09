"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { adminEmail, checkCredentials, checkResetToken, clearResetToken, createResetToken, createSession, destroySession, requireAdmin, setAdminPassword } from "@/lib/auth";
import { mailConfigured, sendMail } from "@/lib/mail";
import { SITE } from "@/lib/site";
import { findOrCreateCustomer, nextBookingRef, normalizePhone } from "@/lib/bookings";
import { computeTotals, nextInvoiceNumber, round, type InvoiceLine } from "@/lib/invoices";
import { getSettings, saveSettings, type Settings } from "@/lib/settings";
import { parisToDate } from "@/lib/format";
import { bookingKind, estimateTrip } from "@/lib/trip";

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
const num = (fd: FormData, k: string) => {
  const v = str(fd, k);
  if (v == null) return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : null;
};

/* ---------------- Authentification ---------------- */
const attempts = new Map<string, { n: number; t: number }>();

export async function login(_: unknown, fd: FormData) {
  const email = str(fd, "email") || "";
  const a = attempts.get(email) || { n: 0, t: Date.now() };
  if (Date.now() - a.t > 15 * 60_000) { a.n = 0; a.t = Date.now(); }
  if (a.n >= 8) return { error: "Trop de tentatives. Réessayez dans 15 minutes." };
  if (!(await checkCredentials(email, str(fd, "password") || ""))) {
    attempts.set(email, { n: a.n + 1, t: a.t });
    return { error: "Identifiants incorrects." };
  }
  attempts.delete(email);
  await createSession(email);
  redirect("/admin");
}

export async function changePassword(_: unknown, fd: FormData) {
  const session = await requireAdmin();
  const raw = (k: string) => { const v = fd.get(k); return typeof v === "string" ? v : ""; };
  const current = raw("current"), next = raw("next"), confirm = raw("confirm");
  if (!(await checkCredentials(session.email, current))) return { error: "Mot de passe actuel incorrect." };
  if (next.length < 10) return { error: "Le nouveau mot de passe doit faire au moins 10 caractères." };
  if (next !== confirm) return { error: "Les deux nouveaux mots de passe ne sont pas identiques." };
  if (next === current) return { error: "Le nouveau mot de passe doit être différent de l'actuel." };
  await setAdminPassword(next);
  await createSession(session.email);
  return { ok: true };
}

let lastResetRequest = 0;

export async function requestPasswordReset(_: unknown, fd: FormData) {
  const email = (str(fd, "email") || "").toLowerCase();
  const done = { ok: "Si cette adresse est celle de l'espace gestion, un e-mail vient d'être envoyé. Le lien est valable 1 heure." };
  if (!mailConfigured()) return { error: "L'envoi d'e-mails n'est pas encore configuré sur le site." };
  if (!email || email !== adminEmail()) return done;
  if (Date.now() - lastResetRequest < 2 * 60_000) return done;
  lastResetRequest = Date.now();
  const token = await createResetToken();
  const link = `${SITE.url}/admin/reinitialiser?token=${token}`;
  const sent = await sendMail(
    adminEmail(),
    "Seven Taxi – Réinitialisation du mot de passe",
    `Bonjour,\n\nPour choisir un nouveau mot de passe pour l'espace gestion Seven Taxi, ouvrez ce lien (valable 1 heure) :\n\n${link}\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail : votre mot de passe actuel reste valable.`,
  );
  if (!sent) return { error: "L'e-mail n'a pas pu être envoyé. Réessayez dans quelques minutes." };
  return done;
}

export async function resetPassword(_: unknown, fd: FormData) {
  const raw = (k: string) => { const v = fd.get(k); return typeof v === "string" ? v : ""; };
  const token = raw("token"), next = raw("next"), confirm = raw("confirm");
  if (!(await checkResetToken(token))) return { error: "Ce lien n'est plus valable. Faites une nouvelle demande." };
  if (next.length < 10) return { error: "Le nouveau mot de passe doit faire au moins 10 caractères." };
  if (next !== confirm) return { error: "Les deux mots de passe ne sont pas identiques." };
  await setAdminPassword(next);
  await clearResetToken();
  redirect("/admin/login?reinitialise=1");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------------- Réservations ---------------- */
export async function setBookingStatus(id: string, status: string) {
  await requireAdmin();
  const data: Record<string, unknown> = { status };
  await db.booking.update({ where: { id }, data });
  revalidatePath("/admin", "layout");
}

export async function updateBooking(id: string, fd: FormData) {
  await requireAdmin();
  const date = str(fd, "date");
  const time = str(fd, "time");
  await db.booking.update({
    where: { id },
    data: {
      pickup: str(fd, "pickup") ?? undefined,
      dropoff: str(fd, "dropoff") ?? undefined,
      date: date && time ? parisToDate(date, time) : undefined,
      passengers: num(fd, "passengers") ?? undefined,
      luggage: num(fd, "luggage") ?? undefined,
      flightNumber: str(fd, "flightNumber"),
      price: num(fd, "price"),
      priceType: str(fd, "priceType"),
      distanceKm: num(fd, "distanceKm"),
      paymentMode: str(fd, "paymentMode") ?? undefined,
      paymentLink: str(fd, "paymentLink"),
      internalNotes: str(fd, "internalNotes"),
      priority: fd.get("priority") === "on",
    },
  });
  revalidatePath("/admin", "layout");
}

export async function markPaid(id: string, fd: FormData) {
  await requireAdmin();
  const method = str(fd, "method") || "CB";
  const amount = num(fd, "amount");
  await db.booking.update({
    where: { id },
    data: {
      paymentStatus: "PAYE",
      paymentMethod: method,
      paidAt: new Date(),
      ...(amount != null ? { price: amount } : {}),
    },
  });
  revalidatePath("/admin", "layout");
}

export async function markUnpaid(id: string) {
  await requireAdmin();
  await db.booking.update({ where: { id }, data: { paymentStatus: "NON_PAYE", paymentMethod: null, paidAt: null } });
  revalidatePath("/admin", "layout");
}

/** Crée un lien de paiement Stripe (si STRIPE_SECRET_KEY) pour le prix de la course. */
export async function createPaymentLink(id: string) {
  await requireAdmin();
  const b = await db.booking.findUniqueOrThrow({ where: { id } });
  if (!b.price) return { error: "Indiquez d'abord le prix de la course." };
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return { error: "Paiement en ligne indisponible." };
  const body = new URLSearchParams({
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][product_data][name]": `Course taxi ${b.ref} – ${b.pickup} → ${b.dropoff}`.slice(0, 250),
    "line_items[0][price_data][unit_amount]": String(Math.round(b.price * 100)),
    "line_items[0][quantity]": "1",
    "metadata[booking_ref]": b.ref,
    "restrictions[completed_sessions][limit]": "1",
  });
  // Payment Links API nécessite un Price : on crée d'abord le prix
  const priceRes = await fetch("https://api.stripe.com/v1/prices", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      currency: "eur",
      unit_amount: String(Math.round(b.price * 100)),
      "product_data[name]": `Course taxi ${b.ref}`,
    }),
  });
  const price = await priceRes.json();
  if (!priceRes.ok) return { error: price.error?.message || "Erreur Stripe" };
  body.delete("line_items[0][price_data][currency]");
  body.delete("line_items[0][price_data][product_data][name]");
  body.delete("line_items[0][price_data][unit_amount]");
  body.set("line_items[0][price]", price.id);
  const res = await fetch("https://api.stripe.com/v1/payment_links", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const link = await res.json();
  if (!res.ok) return { error: link.error?.message || "Erreur Stripe" };
  await db.booking.update({ where: { id }, data: { paymentLink: link.url, paymentStatus: "LIEN_ENVOYE" } });
  revalidatePath("/admin", "layout");
  return { url: link.url as string };
}

export async function createBookingManual(fd: FormData) {
  await requireAdmin();
  const s = await getSettings();
  const name = str(fd, "name") || "Client";
  const phone = str(fd, "phone") || "";
  const pickup = str(fd, "pickup") || "";
  const dropoff = str(fd, "dropoff") || "";
  const passengers = num(fd, "passengers") || 1;
  const when = parisToDate(str(fd, "date")!, str(fd, "time")!);
  const est = await estimateTrip({ pickup, dropoff, date: str(fd, "date")!, time: str(fd, "time")!, passengers, booking: bookingKind(when), tariffs: s.tariffs });
  const customer = phone
    ? await findOrCreateCustomer({ name, phone, email: str(fd, "email"), company: str(fd, "hotelName") })
    : null;
  const b = await db.booking.create({
    data: {
      ref: await nextBookingRef(),
      status: "CONFIRMEE",
      source: str(fd, "source") || "TELEPHONE",
      customerId: customer?.id,
      name,
      phone: normalizePhone(phone),
      email: str(fd, "email"),
      hotelName: str(fd, "hotelName"),
      pickup,
      dropoff,
      date: when,
      passengers,
      luggage: num(fd, "luggage") || 0,
      flightNumber: str(fd, "flightNumber"),
      price: num(fd, "price") ?? (est.type === "FORFAIT" ? est.amount : null),
      priceType: est.type,
      estimate: est.amount,
      paymentMode: str(fd, "paymentMode") || "A_BORD",
      internalNotes: str(fd, "internalNotes"),
    },
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/reservations/${b.id}`);
}

export async function deleteBooking(id: string) {
  await requireAdmin();
  const inv = await db.invoice.count({ where: { bookingId: id } });
  if (inv > 0) {
    await db.booking.update({ where: { id }, data: { status: "ANNULEE" } });
  } else {
    await db.booking.delete({ where: { id } });
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/reservations");
}

/* ---------------- Factures & reçus ---------------- */
export async function createInvoiceFromBooking(bookingId: string, kind: "FACTURE" | "RECU") {
  await requireAdmin();
  const s = await getSettings();
  const b = await db.booking.findUniqueOrThrow({ where: { id: bookingId }, include: { customer: true } });
  if (!b.price) throw new Error("Prix de la course manquant");
  const extraPax = Math.max(0, b.passengers - 4);
  const base = round(b.price - extraPax * s.tariffs.extraPassenger);
  const d = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" }).format(b.date);
  const lines: InvoiceLine[] =
    extraPax > 0 && base > 0
      ? [
          { label: `Course taxi du ${d} — ${b.pickup} → ${b.dropoff}`, qty: 1, unitTTC: base },
          { label: "Supplément passager (à partir du 5e)", qty: extraPax, unitTTC: s.tariffs.extraPassenger },
        ]
      : [{ label: `Course taxi du ${d} — ${b.pickup} → ${b.dropoff} (${b.passengers} pass.)`, qty: 1, unitTTC: b.price }];
  const totals = computeTotals(lines, s.invoice);
  const paid = b.paymentStatus === "PAYE";
  const inv = await db.invoice.create({
    data: {
      number: await nextInvoiceNumber(kind),
      kind,
      bookingId: b.id,
      customerId: b.customerId,
      clientName: b.customer?.name || b.name,
      clientCompany: b.customer?.company || b.hotelName,
      clientAddress: b.customer?.address,
      clientEmail: b.customer?.email || b.email,
      clientSiret: b.customer?.siret,
      lines: JSON.stringify(lines),
      ...totals,
      dueDate: kind === "FACTURE" && !paid ? new Date(Date.now() + s.invoice.paymentTermsDays * 86400000) : null,
      status: paid || kind === "RECU" ? "PAYEE" : "EMISE",
      paymentMethod: b.paymentMethod,
      paidAt: paid ? b.paidAt : kind === "RECU" ? new Date() : null,
    },
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/factures/${inv.id}`);
}

export async function createInvoiceManual(fd: FormData) {
  await requireAdmin();
  const s = await getSettings();
  const kind = (str(fd, "kind") as "FACTURE" | "RECU") || "FACTURE";
  const lines: InvoiceLine[] = [];
  for (let i = 0; i < 10; i++) {
    const label = str(fd, `label${i}`);
    const unit = num(fd, `unit${i}`);
    if (label && unit != null) lines.push({ label, qty: num(fd, `qty${i}`) || 1, unitTTC: unit });
  }
  if (!lines.length) throw new Error("Aucune ligne");
  const customerId = str(fd, "customerId");
  const c = customerId ? await db.customer.findUnique({ where: { id: customerId } }) : null;
  const totals = computeTotals(lines, s.invoice);
  const inv = await db.invoice.create({
    data: {
      number: await nextInvoiceNumber(kind),
      kind,
      customerId: c?.id,
      clientName: str(fd, "clientName") || c?.name || "Client",
      clientCompany: str(fd, "clientCompany") || c?.company,
      clientAddress: str(fd, "clientAddress") || c?.address,
      clientEmail: str(fd, "clientEmail") || c?.email,
      clientSiret: c?.siret,
      lines: JSON.stringify(lines),
      ...totals,
      notes: str(fd, "notes"),
      dueDate: kind === "FACTURE" ? new Date(Date.now() + s.invoice.paymentTermsDays * 86400000) : null,
      status: kind === "RECU" ? "PAYEE" : "EMISE",
      paidAt: kind === "RECU" ? new Date() : null,
      paymentMethod: str(fd, "paymentMethod"),
    },
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/factures/${inv.id}`);
}

/** Facture mensuelle groupée pour un client (hôtel / entreprise). */
export async function createMonthlyInvoice(fd: FormData) {
  await requireAdmin();
  const s = await getSettings();
  const customerId = str(fd, "customerId")!;
  const month = str(fd, "month")!; // YYYY-MM
  const [y, m] = month.split("-").map(Number);
  const from = parisToDate(`${month}-01`, "00:00");
  const to = parisToDate(`${m === 12 ? y + 1 : y}-${String(m === 12 ? 1 : m + 1).padStart(2, "0")}-01`, "00:00");
  const c = await db.customer.findUniqueOrThrow({ where: { id: customerId } });
  const bookings = await db.booking.findMany({
    where: { customerId, status: "TERMINEE", date: { gte: from, lt: to }, invoices: { none: {} }, price: { not: null } },
    orderBy: { date: "asc" },
  });
  if (!bookings.length) return;
  const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" });
  const lines: InvoiceLine[] = bookings.map((b) => ({
    label: `${b.ref} — ${fmt.format(b.date)} — ${b.pickup} → ${b.dropoff}${b.roomNumber ? ` (ch. ${b.roomNumber})` : ""}`,
    qty: 1,
    unitTTC: b.price!,
  }));
  const totals = computeTotals(lines, s.invoice);
  const inv = await db.invoice.create({
    data: {
      number: await nextInvoiceNumber("FACTURE"),
      kind: "FACTURE",
      customerId,
      clientName: c.name,
      clientCompany: c.company,
      clientAddress: c.address,
      clientEmail: c.email,
      clientSiret: c.siret,
      lines: JSON.stringify(lines),
      ...totals,
      notes: `Relevé des courses de ${new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(from)}`,
      dueDate: new Date(Date.now() + s.invoice.paymentTermsDays * 86400000),
    },
  });
  // Rattache chaque course à la facture via une facture "liée" : on mémorise dans les notes internes
  await db.booking.updateMany({
    where: { id: { in: bookings.map((b) => b.id) } },
    data: { internalNotes: `Facturée sur ${inv.number}` },
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/factures/${inv.id}`);
}

export async function setInvoicePaid(id: string, fd: FormData) {
  await requireAdmin();
  const method = str(fd, "method") || "VIREMENT";
  const inv = await db.invoice.update({ where: { id }, data: { status: "PAYEE", paidAt: new Date(), paymentMethod: method } });
  if (inv.bookingId)
    await db.booking.update({ where: { id: inv.bookingId }, data: { paymentStatus: "PAYE", paymentMethod: method, paidAt: new Date() } });
  revalidatePath("/admin", "layout");
}

/** Une facture émise ne se supprime pas : elle s'annule (numérotation continue). */
export async function cancelInvoice(id: string) {
  await requireAdmin();
  await db.invoice.update({ where: { id }, data: { status: "ANNULEE" } });
  revalidatePath("/admin", "layout");
}

/* ---------------- Clients ---------------- */
export async function saveCustomer(id: string | null, fd: FormData) {
  await requireAdmin();
  const data = {
    type: str(fd, "type") || "PARTICULIER",
    name: str(fd, "name") || "Sans nom",
    company: str(fd, "company"),
    phone: str(fd, "phone") ? normalizePhone(str(fd, "phone")!) : null,
    email: str(fd, "email"),
    address: str(fd, "address"),
    siret: str(fd, "siret"),
    vatNumber: str(fd, "vatNumber"),
    notes: str(fd, "notes"),
  };
  const c = id ? await db.customer.update({ where: { id }, data }) : await db.customer.create({ data });
  revalidatePath("/admin", "layout");
  if (!id) redirect(`/admin/clients/${c.id}`);
}

/* ---------------- Dépenses ---------------- */
export async function addExpense(fd: FormData) {
  await requireAdmin();
  await db.expense.create({
    data: {
      date: parisToDate(str(fd, "date")!, "12:00"),
      category: str(fd, "category") || "AUTRE",
      label: str(fd, "label"),
      amount: num(fd, "amount") || 0,
      kg: num(fd, "kg"),
      odometer: num(fd, "odometer") != null ? Math.round(num(fd, "odometer")!) : null,
    },
  });
  revalidatePath("/admin", "layout");
}

export async function deleteExpense(id: string) {
  await requireAdmin();
  await db.expense.delete({ where: { id } });
  revalidatePath("/admin", "layout");
}

/* ---------------- Messages ---------------- */
export async function toggleMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await db.contactMessage.update({ where: { id }, data: { read } });
  revalidatePath("/admin", "layout");
}

/* ---------------- Paramètres ---------------- */
export async function updateSettings(fd: FormData) {
  await requireAdmin();
  const cur = await getSettings();
  const n = (k: string, d: number) => num(fd, k) ?? d;
  const next: Settings = {
    company: {
      legalName: str(fd, "legalName") || cur.company.legalName,
      tradeName: str(fd, "tradeName") || cur.company.tradeName,
      address: str(fd, "address") || "",
      siret: str(fd, "siret") || "",
      vatNumber: str(fd, "vatNumber") || "",
      licence: str(fd, "licence") || "",
      email: str(fd, "email") || cur.company.email,
      phone: str(fd, "phone") || cur.company.phone,
      iban: str(fd, "iban") || "",
    },
    invoice: {
      vatMode: str(fd, "vatMode") === "FRANCHISE" ? "FRANCHISE" : "TVA",
      vatRate: n("vatRate", cur.invoice.vatRate),
      paymentTermsDays: n("paymentTermsDays", cur.invoice.paymentTermsDays),
      footer: str(fd, "footer") || "",
    },
    tariffs: {
      cdgRiveDroite: n("cdgRiveDroite", cur.tariffs.cdgRiveDroite),
      cdgRiveGauche: n("cdgRiveGauche", cur.tariffs.cdgRiveGauche),
      orlyRiveDroite: n("orlyRiveDroite", cur.tariffs.orlyRiveDroite),
      orlyRiveGauche: n("orlyRiveGauche", cur.tariffs.orlyRiveGauche),
      extraPassenger: n("extraPassenger", cur.tariffs.extraPassenger),
      minimumFare: n("minimumFare", cur.tariffs.minimumFare),
      bookingFee: n("bookingFee", cur.tariffs.bookingFee),
      bookingFeeAdvance: n("bookingFeeAdvance", cur.tariffs.bookingFeeAdvance),
      priseEnCharge: n("priseEnCharge", cur.tariffs.priseEnCharge),
      kmA: n("kmA", cur.tariffs.kmA),
      kmB: n("kmB", cur.tariffs.kmB),
      kmC: n("kmC", cur.tariffs.kmC),
      hourA: n("hourA", cur.tariffs.hourA),
      hourB: n("hourB", cur.tariffs.hourB),
      hourC: n("hourC", cur.tariffs.hourC),
    },
    features: {
      pmrEnabled: fd.get("pmrEnabled") === "on",
      onlinePaymentEnabled: fd.get("onlinePaymentEnabled") === "on",
      acceptingBookings: fd.get("acceptingBookings") === "on",
    },
    goals: { monthlyRevenue: n("monthlyRevenue", cur.goals.monthlyRevenue) },
  };
  await saveSettings(next);
  revalidatePath("/", "layout");
}
