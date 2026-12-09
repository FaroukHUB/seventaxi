import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { findOrCreateCustomer, nextBookingRef, normalizePhone, notify } from "@/lib/bookings";
import { parisToDate } from "@/lib/format";
import { bookingKind, estimateTrip } from "@/lib/trip";
import { getSettings } from "@/lib/settings";

const schema = z.object({
  pickup: z.string().trim().min(2).max(200),
  dropoff: z.string().trim().min(2).max(200),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  passengers: z.coerce.number().int().min(1).max(7),
  luggage: z.coerce.number().int().min(0).max(20).default(0),
  flightNumber: z.string().trim().max(30).optional(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional(),
  hotelName: z.string().trim().max(120).optional(),
  roomNumber: z.string().trim().max(30).optional(),
  nameBoard: z.any().optional(),
  childSeat: z.any().optional(),
  pmr: z.any().optional(),
  paymentMode: z.enum(["A_BORD", "EN_LIGNE"]).default("A_BORD"),
  source: z.enum(["SITE", "HOTEL"]).default("SITE"),
  website: z.string().optional(), // honeypot
});

// Limitation simple anti-abus (par instance)
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 8)
    return NextResponse.json({ error: "Trop de demandes, merci de nous appeler" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success)
    return NextResponse.json({ error: "Formulaire incomplet ou invalide" }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ref: "OK" }); // robot

  if ((d.pmr === "on" || d.pmr === true || d.pmr === "true") && d.passengers > 6)
    return NextResponse.json({ error: "Avec un fauteuil roulant : 1 passager en fauteuil + 5 accompagnants maximum (6 personnes)" }, { status: 400 });

  const settings = await getSettings();
  if (!settings.features.acceptingBookings)
    return NextResponse.json({ error: "Réservations en ligne momentanément fermées" }, { status: 503 });

  const date = parisToDate(d.date, d.time);
  if (date.getTime() < now - 15 * 60_000)
    return NextResponse.json({ error: "La date de prise en charge est passée" }, { status: 400 });

  const est = await estimateTrip({ pickup: d.pickup, dropoff: d.dropoff, date: d.date, time: d.time, passengers: d.passengers, booking: bookingKind(date), tariffs: settings.tariffs });
  const customer = await findOrCreateCustomer({
    name: d.name, phone: d.phone, email: d.email || null,
    company: d.hotelName || null, type: d.hotelName ? "HOTEL" : "PARTICULIER",
  });
  const on = (v: unknown) => v === "on" || v === true || v === "true";

  const booking = await db.booking.create({
    data: {
      ref: await nextBookingRef(),
      source: d.source,
      priority: d.source === "HOTEL",
      customerId: customer.id,
      name: d.name,
      phone: normalizePhone(d.phone),
      email: d.email || null,
      hotelName: d.hotelName || null,
      roomNumber: d.roomNumber || null,
      pickup: d.pickup,
      dropoff: d.dropoff,
      date,
      passengers: d.passengers,
      luggage: d.luggage,
      flightNumber: d.flightNumber?.toUpperCase() || null,
      notes: d.notes || null,
      nameBoard: on(d.nameBoard),
      childSeat: on(d.childSeat),
      pmr: on(d.pmr),
      paymentMode: d.paymentMode,
      priceType: est.type,
      estimate: est.amount,
    },
  });

  await notify(
    `🚖 Nouvelle réservation ${booking.ref} — ${d.date} ${d.time}`,
    `${d.name} (${d.phone})\n${d.pickup} → ${d.dropoff}\n${d.passengers} pax, ${d.luggage} bagages${d.flightNumber ? `, vol ${d.flightNumber}` : ""}\nPaiement : ${d.paymentMode === "EN_LIGNE" ? "en ligne" : "à bord"}\n${est.label}${est.type === "FORFAIT" && est.amount ? ` : ${est.amount} €` : est.low ? ` : ${est.low}–${est.high} €` : ""}\n${d.notes || ""}`,
  );

  return NextResponse.json({ ref: booking.ref });
}
