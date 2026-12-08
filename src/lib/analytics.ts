import "server-only";
import { db } from "./db";
import { addDays, parisDayStart, parisMonthStart, parisParts } from "./format";
import { detectAirport, estimatedDuration } from "./pricing";

const DONE = ["TERMINEE"];
const ACTIVE = ["NOUVELLE", "CONFIRMEE", "EN_COURS"];
const revenueOf = (b: { price: number | null }) => b.price ?? 0;

export type Alert = { level: "critical" | "warning" | "info"; title: string; detail: string; href?: string };
export type Insight = { title: string; detail: string };

export async function getDashboard() {
  const now = new Date();
  const today = parisDayStart(0);
  const tomorrow = addDays(today, 1);
  const in2days = addDays(today, 2);
  const monthStart = parisMonthStart(0);
  const prevMonthStart = parisMonthStart(-1);
  const yearAgo = parisMonthStart(-11);
  const p = parisParts(now);
  const dayOfMonth = p.day;
  const prevSamePoint = new Date(prevMonthStart.getTime() + (now.getTime() - monthStart.getTime()));

  const [bookings12m, upcoming, newOnes, expensesMonth, expenses12m, unpaidInvoices, unreadMessages, customersCount] =
    await Promise.all([
      db.booking.findMany({
        where: { date: { gte: yearAgo } },
        select: { id: true, date: true, status: true, price: true, pickup: true, dropoff: true, source: true, passengers: true, paymentStatus: true, paymentMethod: true, hotelName: true, customerId: true, createdAt: true, distanceKm: true },
      }),
      db.booking.findMany({
        where: { date: { gte: new Date(now.getTime() - 3 * 3600000), lt: in2days }, status: { in: ACTIVE } },
        orderBy: { date: "asc" },
      }),
      db.booking.findMany({ where: { status: "NOUVELLE" }, orderBy: { date: "asc" } }),
      db.expense.findMany({ where: { date: { gte: monthStart } } }),
      db.expense.findMany({ where: { date: { gte: yearAgo } }, select: { date: true, amount: true, category: true, kg: true, odometer: true } }),
      db.invoice.findMany({ where: { status: "EMISE" }, orderBy: { issuedAt: "asc" } }),
      db.contactMessage.count({ where: { read: false } }),
      db.customer.count(),
    ]);

  const done = bookings12m.filter((b) => DONE.includes(b.status));
  const inRange = (d: Date, a: Date, b: Date) => d >= a && d < b;

  // --- KPI ---
  const caMonth = done.filter((b) => inRange(b.date, monthStart, now)).reduce((a, b) => a + revenueOf(b), 0);
  const caPrevSame = done.filter((b) => inRange(b.date, prevMonthStart, prevSamePoint)).reduce((a, b) => a + revenueOf(b), 0);
  const caPrevMonth = done.filter((b) => inRange(b.date, prevMonthStart, monthStart)).reduce((a, b) => a + revenueOf(b), 0);
  const caToday = done.filter((b) => inRange(b.date, today, tomorrow)).reduce((a, b) => a + revenueOf(b), 0);
  const ridesMonth = done.filter((b) => inRange(b.date, monthStart, now)).length;
  const ridesPrevSame = done.filter((b) => inRange(b.date, prevMonthStart, prevSamePoint)).length;
  const avgTicket = ridesMonth ? caMonth / ridesMonth : 0;
  const expMonth = expensesMonth.reduce((a, e) => a + e.amount, 0);
  const daysInMonth = new Date(Date.UTC(p.year, p.month, 0)).getUTCDate();
  const projection = dayOfMonth > 0 ? (caMonth / dayOfMonth) * daysInMonth : 0;

  // Taux de conversion des demandes (30 derniers jours)
  const last30 = bookings12m.filter((b) => b.createdAt >= addDays(today, -30));
  const conv = last30.length
    ? last30.filter((b) => b.status !== "ANNULEE").length / last30.length
    : 0;

  // --- 12 mois CA / dépenses ---
  const months = Array.from({ length: 12 }, (_, i) => {
    const start = parisMonthStart(i - 11);
    const end = parisMonthStart(i - 10);
    const ca = done.filter((b) => inRange(b.date, start, end)).reduce((a, b) => a + revenueOf(b), 0);
    const exp = expenses12m.filter((e) => inRange(e.date, start, end)).reduce((a, e) => a + e.amount, 0);
    const rides = done.filter((b) => inRange(b.date, start, end)).length;
    return {
      key: `${parisParts(start).year}-${String(parisParts(start).month).padStart(2, "0")}`,
      label: new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: "Europe/Paris" }).format(start).replace(".", ""),
      ca, exp, rides, net: ca - exp,
    };
  });

  // --- Heatmap demande jour × tranche horaire (toutes demandes non annulées, 12 mois) ---
  const slots = ["0-4h", "4-7h", "7-10h", "10-13h", "13-16h", "16-19h", "19-22h", "22-24h"];
  const slotOf = (h: number) => (h < 4 ? 0 : h < 7 ? 1 : h < 10 ? 2 : h < 13 ? 3 : h < 16 ? 4 : h < 19 ? 5 : h < 22 ? 6 : 7);
  const heat = Array.from({ length: 7 }, () => Array(slots.length).fill(0) as number[]);
  for (const b of bookings12m) {
    if (b.status === "ANNULEE") continue;
    const pp = parisParts(b.date);
    heat[pp.weekday][slotOf(pp.hour)]++;
  }

  // --- Répartitions ---
  const bySource: Record<string, { n: number; ca: number }> = {};
  const byDest: Record<string, { n: number; ca: number }> = {};
  const byHotel: Record<string, { n: number; ca: number }> = {};
  for (const b of done) {
    (bySource[b.source] ??= { n: 0, ca: 0 }).n++;
    bySource[b.source].ca += revenueOf(b);
    const a = detectAirport(b.pickup) || detectAirport(b.dropoff);
    const dest = a === "CDG" ? "Roissy-CDG" : a === "ORLY" ? "Orly" : a === "BEAUVAIS" ? "Beauvais"
      : /gare/i.test(b.pickup + b.dropoff) ? "Gares"
      : /disney/i.test(b.pickup + b.dropoff) ? "Disneyland"
      : /versailles/i.test(b.pickup + b.dropoff) ? "Versailles"
      : /d[ée]fense/i.test(b.pickup + b.dropoff) ? "La Défense" : "Autres trajets";
    (byDest[dest] ??= { n: 0, ca: 0 }).n++;
    byDest[dest].ca += revenueOf(b);
    if (b.hotelName) {
      (byHotel[b.hotelName] ??= { n: 0, ca: 0 }).n++;
      byHotel[b.hotelName].ca += revenueOf(b);
    }
  }
  const totalCA12 = done.reduce((a, b) => a + revenueOf(b), 0);

  // --- Alertes intelligentes ---
  const alerts: Alert[] = [];
  for (const b of newOnes) {
    const mins = (b.date.getTime() - now.getTime()) / 60000;
    const waiting = (now.getTime() - b.createdAt.getTime()) / 60000;
    if (mins < 0) alerts.push({ level: "critical", title: `Demande non traitée et déjà passée`, detail: `${b.ref} · ${b.name}`, href: `/admin/reservations/${b.id}` });
    else if (mins < 180) alerts.push({ level: "critical", title: `Course dans ${Math.round(mins)} min non confirmée`, detail: `${b.ref} · ${b.name} · ${b.pickup}`, href: `/admin/reservations/${b.id}` });
    else if (waiting > 30) alerts.push({ level: "warning", title: `Demande en attente depuis ${waiting > 120 ? Math.round(waiting / 60) + " h" : Math.round(waiting) + " min"}`, detail: `${b.ref} · ${b.name}`, href: `/admin/reservations/${b.id}` });
  }
  // Conflits de planning (un seul véhicule)
  const sched = upcoming.filter((b) => b.status !== "ANNULEE");
  for (let i = 0; i < sched.length; i++) {
    for (let j = i + 1; j < sched.length; j++) {
      const a = sched[i], b = sched[j];
      const endA = a.date.getTime() + (estimatedDuration(a.pickup, a.dropoff) + 20) * 60000;
      if (b.date.getTime() < endA) {
        alerts.push({ level: "critical", title: "Conflit de planning", detail: `${a.ref} et ${b.ref} se chevauchent (durée estimée + 20 min de battement)`, href: `/admin/planning` });
      }
    }
  }
  const overdue = unpaidInvoices.filter((i) => i.dueDate && i.dueDate < now);
  if (overdue.length) alerts.push({ level: "warning", title: `${overdue.length} facture(s) en retard de paiement`, detail: `${overdue.reduce((a, i) => a + i.totalTTC, 0).toFixed(2)} € à relancer`, href: "/admin/factures?statut=EMISE" });
  const unpaidDone = done.filter((b) => b.paymentStatus !== "PAYE" && b.date >= addDays(today, -60));
  if (unpaidDone.length) alerts.push({ level: "warning", title: `${unpaidDone.length} course(s) terminée(s) non encaissée(s)`, detail: `${unpaidDone.reduce((a, b) => a + revenueOf(b), 0).toFixed(2)} € à encaisser`, href: "/admin/reservations?paiement=NON_PAYE&statut=TERMINEE" });
  const toClose = bookings12m.filter((b) => ["CONFIRMEE", "EN_COURS"].includes(b.status) && b.date < new Date(now.getTime() - 4 * 3600000));
  if (toClose.length) alerts.push({ level: "info", title: `${toClose.length} course(s) passée(s) à clôturer`, detail: "Marquez-les terminées pour qu'elles comptent dans le CA", href: "/admin/reservations?statut=CONFIRMEE" });
  if (unreadMessages) alerts.push({ level: "info", title: `${unreadMessages} message(s) non lu(s)`, detail: "Contact et demandes partenaires", href: "/admin/messages" });
  for (const b of upcoming) {
    if (b.status === "CONFIRMEE" && !b.price && b.paymentMode === "EN_LIGNE")
      alerts.push({ level: "warning", title: "Paiement en ligne sans prix", detail: `${b.ref} : fixez le prix et envoyez le lien`, href: `/admin/reservations/${b.id}` });
  }

  // --- Insights ---
  const insights: Insight[] = [];
  const dayNames = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  let best = { d: 0, s: 0, v: 0 };
  heat.forEach((row, d) => row.forEach((v, s) => { if (v > best.v) best = { d, s, v }; }));
  if (best.v > 2) insights.push({ title: `Pic de demande : le ${dayNames[best.d]} ${slots[best.s]}`, detail: `${best.v} courses sur 12 mois sur ce créneau. Restez disponible et proche de vos zones fortes à ce moment-là.` });
  const topDest = Object.entries(byDest).sort((a, b) => b[1].ca - a[1].ca)[0];
  if (topDest && totalCA12) insights.push({ title: `${topDest[0]} = ${Math.round((topDest[1].ca / totalCA12) * 100)} % de votre CA`, detail: `${topDest[1].n} courses, panier moyen ${(topDest[1].ca / topDest[1].n).toFixed(0)} €.` });
  const topHotel = Object.entries(byHotel).sort((a, b) => b[1].ca - a[1].ca)[0];
  if (topHotel) insights.push({ title: `Meilleur partenaire : ${topHotel[0]}`, detail: `${topHotel[1].n} courses · ${topHotel[1].ca.toFixed(0)} €. Pensez à le remercier ou proposer la facturation mensuelle.` });
  const groupRides = done.filter((b) => b.passengers >= 5).length;
  if (done.length) insights.push({ title: `${Math.round((groupRides / done.length) * 100)} % de courses de groupe (5+ passagers)`, detail: "C'est l'avantage du van : chaque supplément passager augmente le panier moyen." });
  if (caPrevMonth > 0) {
    const pct = (projection / caPrevMonth - 1) * 100;
    insights.push({ title: `Projection fin de mois : ${projection.toFixed(0)} €`, detail: `${pct >= 0 ? "+" : ""}${pct.toFixed(0)} % par rapport au mois dernier (${caPrevMonth.toFixed(0)} €), au rythme actuel.` });
  }
  // Coût de la recharge au km (à partir des recharges avec kilométrage)
  const fills = expenses12m.filter((e) => e.category === "HYDROGENE" && e.odometer).sort((a, b) => a.odometer! - b.odometer!);
  if (fills.length >= 2) {
    const km = fills[fills.length - 1].odometer! - fills[0].odometer!;
    const cost = fills.slice(1).reduce((a, e) => a + e.amount, 0);
    const kg = fills.slice(1).reduce((a, e) => a + (e.kg || 0), 0);
    if (km > 0) insights.push({ title: `Recharge : ${(cost / km * 100).toFixed(1)} € / 100 km`, detail: `${kg ? (kg / km * 100).toFixed(2) + " kWh/100 km · " : ""}sur ${km.toLocaleString("fr-FR")} km suivis.` });
  }
  const sourceSite = bySource["SITE"]?.n || 0;
  if (done.length > 5) insights.push({ title: `${Math.round((sourceSite / done.length) * 100)} % des courses viennent du site`, detail: "Ajoutez le lien de réservation à votre fiche Google et à votre signature WhatsApp pour l'augmenter." });

  return {
    kpi: {
      caToday, caMonth, caPrevSame, caPrevMonth, ridesMonth, ridesPrevSame, avgTicket, expMonth,
      netMonth: caMonth - expMonth, projection, conv, customersCount,
      pendingCount: newOnes.length,
      unpaidAmount: unpaidInvoices.reduce((a, i) => a + i.totalTTC, 0) + unpaidDone.reduce((a, b) => a + revenueOf(b), 0),
    },
    months, heat, slots,
    byDest: Object.entries(byDest).sort((a, b) => b[1].ca - a[1].ca),
    bySource: Object.entries(bySource).sort((a, b) => b[1].n - a[1].n),
    upcoming, newOnes, alerts, insights,
  };
}
