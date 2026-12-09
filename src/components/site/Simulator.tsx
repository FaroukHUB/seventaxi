"use client";

import Link from "next/link";
import { useState } from "react";
import { AddressInput } from "./AddressInput";
import { EstimateBox } from "./EstimateBox";
import { useEstimate } from "./useEstimate";

function parisNow() {
  const p = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return { date: `${g("year")}-${g("month")}-${g("day")}`, time: `${g("hour").replace("24", "00")}:${g("minute")}` };
}

export function Simulator() {
  const now = parisNow();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState(now.date);
  const [time, setTime] = useState(now.time);
  const [passengers, setPassengers] = useState(1);
  const [booking, setBooking] = useState<"NONE" | "IMMEDIATE" | "ADVANCE">("NONE");
  const { est, loading } = useEstimate({ pickup, dropoff, date, time, passengers, booking });

  return (
    <div className="card p-5 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="sim-from">Départ</label>
          <AddressInput id="sim-from" name="pickup" placeholder="Adresse, gare, aéroport…" value={pickup} onChange={setPickup} />
        </div>
        <div>
          <label className="label" htmlFor="sim-to">Arrivée</label>
          <AddressInput id="sim-to" name="dropoff" placeholder="Adresse, gare, aéroport…" value={dropoff} onChange={setDropoff} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="sim-date">Date</label>
            <input id="sim-date" type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="sim-time">Heure</label>
            <input id="sim-time" type="time" className="field" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="sim-pax">Passagers</label>
            <select id="sim-pax" className="field" value={passengers} onChange={(e) => setPassengers(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="sim-booking">Réservation</label>
            <select id="sim-booking" className="field" value={booking} onChange={(e) => setBooking(e.target.value as typeof booking)}>
              <option value="NONE">Taxi pris à la station / hélé</option>
              <option value="IMMEDIATE">Réservation immédiate</option>
              <option value="ADVANCE">Réservation à l&apos;avance</option>
            </select>
          </div>
        </div>
      </div>
      {!est && !loading && <p className="mt-5 text-sm text-ink-400">Saisissez un départ et une arrivée pour obtenir l&apos;estimation détaillée.</p>}
      <EstimateBox est={est} loading={loading} showLines />
      {est && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/#reserver" className="btn-primary">Réserver ce trajet</Link>
        </div>
      )}
    </div>
  );
}
