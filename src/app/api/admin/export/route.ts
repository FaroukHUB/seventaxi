import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { EXPENSE_CATS, PAY_METHODS, SOURCES, STATUS } from "@/lib/format";

export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" });
const d = (x: Date | null | undefined) => (x ? fmt.format(x) : "");
const n = (x: number | null | undefined) => (x == null ? "" : x.toFixed(2).replace(".", ","));

function csv(rows: (string | number | null | undefined)[][]) {
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + rows.map((r) => r.map(esc).join(";")).join("\r\n");
}

export async function GET(req: Request) {
  if (!(await getSession())) return new Response("Non autorisé", { status: 401 });
  const type = new URL(req.url).searchParams.get("type");
  let body = "";
  if (type === "reservations") {
    const rows = await db.booking.findMany({ orderBy: { date: "desc" } });
    body = csv([
      ["Réf", "Date course", "Statut", "Origine", "Client", "Téléphone", "E-mail", "Hôtel/Société", "Départ", "Arrivée", "Passagers", "Bagages", "Vol/train", "Prix TTC", "Paiement", "Moyen", "Payé le"],
      ...rows.map((b) => [b.ref, d(b.date), STATUS[b.status]?.label, SOURCES[b.source], b.name, b.phone, b.email, b.hotelName, b.pickup, b.dropoff, b.passengers, b.luggage, b.flightNumber, n(b.price), b.paymentStatus, PAY_METHODS[b.paymentMethod ?? ""] ?? "", d(b.paidAt)]),
    ]);
  } else if (type === "factures") {
    const rows = await db.invoice.findMany({ orderBy: { number: "asc" } });
    body = csv([
      ["Numéro", "Type", "Date", "Client", "Société", "Total HT", "Taux TVA", "TVA", "Total TTC", "Statut", "Payé le", "Moyen"],
      ...rows.map((i) => [i.number, i.kind, d(i.issuedAt), i.clientName, i.clientCompany, n(i.totalHT), i.vatRate, n(i.totalVAT), n(i.totalTTC), i.status, d(i.paidAt), PAY_METHODS[i.paymentMethod ?? ""] ?? ""]),
    ]);
  } else if (type === "depenses") {
    const rows = await db.expense.findMany({ orderBy: { date: "desc" } });
    body = csv([
      ["Date", "Catégorie", "Libellé", "Montant TTC", "kg H2", "Compteur km"],
      ...rows.map((e) => [d(e.date), EXPENSE_CATS[e.category], e.label, n(e.amount), e.kg, e.odometer]),
    ]);
  } else {
    return new Response("Type inconnu", { status: 400 });
  }
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="seventaxi-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
