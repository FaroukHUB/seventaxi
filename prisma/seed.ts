/**
 * Données de démonstration (LOCAL UNIQUEMENT) : `npm run db:seed`
 * Ne pas lancer sur la base de production.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const rnd = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = <T,>(arr: T[]) => arr[rnd(0, arr.length - 1)];

const PARIS = ["12 rue de Rivoli, 75001 Paris", "8 avenue de l'Opéra, 75009 Paris", "45 boulevard Saint-Germain, 75005 Paris", "Gare du Nord, Paris", "Gare de Lyon, Paris", "15 rue de Vaugirard, 75006 Paris", "La Défense, Puteaux", "Bezons, rue Édouard Vaillant", "Hôtel Mercure, La Défense", "Montparnasse, 75014 Paris"];
const AIRPORT = ["Aéroport Roissy-CDG Terminal 2E", "Aéroport d'Orly", "Aéroport de Beauvais"];
const OTHER = ["Disneyland Paris", "Château de Versailles"];
const NAMES = ["Martin Dupont", "Sophie Bernard", "James Wilson", "Ahmed Benali", "Laura Rossi", "Familie Schmidt", "Chen Wei", "Isabelle Moreau", "David Cohen", "Fatou Diop", "Carlos García", "Emma Thompson"];
const HOTELS = ["Novotel Paris La Défense", "Hôtel Ibis Bezons", "Pullman Paris La Défense"];

async function main() {
  await db.invoice.deleteMany();
  await db.booking.deleteMany();
  await db.customer.deleteMany();
  await db.expense.deleteMany();
  await db.contactMessage.deleteMany();

  const people = await Promise.all(NAMES.map((n, i) => db.customer.create({ data: { name: n, phone: `+3361234${String(5600 + i)}`, email: `${n.split(" ")[0].toLowerCase()}@exemple.fr` } })));
  const hotels = await Promise.all(HOTELS.map((h, i) => db.customer.create({ data: { type: "HOTEL", name: `Réception ${h.split(" ")[1]}`, company: h, phone: `+3314000${String(1000 + i)}`, email: `reception${i}@hotel.fr`, address: "La Défense, 92400 Courbevoie" } })));

  const now = Date.now();
  let n = 0;
  for (let d = -330; d <= 5; d++) {
    const perDay = d > 0 ? rnd(0, 2) : rnd(0, 3) + (d > -60 ? 1 : 0);
    for (let k = 0; k < perDay; k++) {
      const date = new Date(now + d * 86400000);
      date.setUTCHours(pick([4, 5, 6, 7, 8, 9, 12, 14, 15, 16, 17, 18, 19, 20]), pick([0, 15, 30, 45]), 0, 0);
      const isHotel = Math.random() < 0.25;
      const c = isHotel ? pick(hotels) : pick(people);
      const kind = Math.random();
      const pax = pick([2, 3, 4, 5, 5, 6, 6, 7, 8]);
      let pickup = pick(PARIS), dropoff = pick(AIRPORT), price: number;
      if (kind < 0.65) {
        if (Math.random() < 0.5) [pickup, dropoff] = [dropoff, pickup];
        const a = pickup + dropoff;
        price = /CDG/.test(a) ? (/7500[5-7]|7501[3-5]|Germain|Vaugirard|Montparnasse/.test(a) ? 65 : 56) : /Orly/.test(a) ? 44 : rnd(130, 170);
        price += Math.max(0, pax - 4) * 5.5;
      } else if (kind < 0.8) {
        dropoff = pick(OTHER); price = rnd(70, 110);
      } else {
        dropoff = pick(PARIS); price = rnd(25, 60);
      }
      const past = date.getTime() < now - 3 * 3600000;
      const status = past ? (Math.random() < 0.06 ? "ANNULEE" : "TERMINEE") : d === 0 || Math.random() < 0.7 ? "CONFIRMEE" : "NOUVELLE";
      const paid = status === "TERMINEE" && Math.random() < 0.93;
      n++;
      const ym = `${String(date.getUTCFullYear()).slice(2)}${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
      await db.booking.create({
        data: {
          ref: `ST${ym}-${String(n).padStart(3, "0")}`,
          createdAt: new Date(date.getTime() - rnd(1, 72) * 3600000),
          status, source: isHotel ? "HOTEL" : pick(["SITE", "SITE", "TELEPHONE", "WHATSAPP"]),
          priority: isHotel, customerId: c.id, name: isHotel ? pick(NAMES) : c.name, phone: c.phone!, email: c.email,
          hotelName: isHotel ? c.company : null, roomNumber: isHotel ? String(rnd(101, 520)) : null,
          pickup, dropoff, date, passengers: pax, luggage: rnd(pax - 1, pax + 2), flightNumber: /Aéroport/.test(pickup) ? `AF${rnd(1000, 1999)}` : null,
          nameBoard: /Aéroport/.test(pickup) && Math.random() < 0.5,
          paymentMode: Math.random() < 0.3 ? "EN_LIGNE" : "A_BORD",
          price: status === "NOUVELLE" ? null : price, estimate: price, priceType: kind < 0.65 ? "FORFAIT" : "COMPTEUR",
          paymentStatus: paid ? "PAYE" : "NON_PAYE", paymentMethod: paid ? pick(["CB", "CB", "CB", "ESPECES", "EN_LIGNE"]) : null,
          paidAt: paid ? date : null,
        },
      });
    }
  }
  let odo = 12000;
  for (let d = -330; d <= 0; d += rnd(3, 5)) {
    const kg = +(rnd(30, 44) / 10).toFixed(1);
    odo += rnd(320, 450);
    await db.expense.create({ data: { date: new Date(now + d * 86400000), category: "HYDROGENE", label: "Station Hysetco", amount: +(kg * 12).toFixed(2), kg, odometer: odo } });
  }
  for (let m = 0; m < 11; m++) {
    const date = new Date(now - m * 30 * 86400000);
    await db.expense.create({ data: { date, category: "ASSURANCE", label: "Assurance taxi", amount: 285 } });
    await db.expense.create({ data: { date, category: "LAVAGE", label: "Lavage", amount: rnd(30, 60) } });
    if (m % 4 === 0) await db.expense.create({ data: { date, category: "ENTRETIEN", label: "Révision", amount: rnd(180, 420) } });
  }
  await db.contactMessage.create({ data: { kind: "PARTENAIRE", name: "Claire Martin", company: "Hôtel Le Bezons", email: "claire@hotel-bezons.fr", phone: "0130000000", message: "Bonjour, nous recevons régulièrement des groupes et cherchons un partenaire van 8 places avec facturation mensuelle." } });
  console.log(`Seed OK : ${n} réservations`);
}

main().finally(() => db.$disconnect());
