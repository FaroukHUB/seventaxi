"use client";

import Link from "next/link";
import { useState } from "react";
import { eur } from "@/lib/format";
import { AddressInput } from "./AddressInput";
import { TimePicker } from "./TimePicker";
import { useEstimate } from "./useEstimate";

function parisNow() {
  const p = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return { date: `${g("year")}-${g("month")}-${g("day")}`, time: `${g("hour").replace("24", "00")}:${g("minute")}` };
}

const QUICK = ["Aéroport Roissy-CDG", "Aéroport d'Orly", "Gare du Nord", "Gare de Lyon", "Tour Eiffel", "Disneyland Paris"];
const BOOKINGS = [
  { v: "NONE", label: "Pris à la station" },
  { v: "IMMEDIATE", label: "Réservé maintenant" },
  { v: "ADVANCE", label: "Réservé à l'avance" },
] as const;

const fieldCls =
  "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-ink-400 outline-none transition focus:border-gold-400/70 focus:bg-white/[0.09] focus:ring-4 focus:ring-gold-400/15";

function Icon({ d, className = "h-4 w-4" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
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

  const fill = (place: string) => (!pickup ? setPickup(place) : place !== pickup ? setDropoff(place) : null);
  const swap = () => { setPickup(dropoff); setDropoff(pickup); };
  const fixed = est?.type === "FORFAIT";

  return (
    <div className="theme-dark overflow-hidden rounded-[28px] bg-[radial-gradient(120%_80%_at_0%_0%,#2a2210_0%,#0f0e0c_45%,#0a0a09_100%)] shadow-[0_30px_80px_-30px_rgba(20,15,5,0.65)] ring-1 ring-gold-400/20">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        {/* ——— Saisie ——— */}
        <div className="p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gold-400/15 text-gold-300">
              <Icon d="M5 17h14M6 17l1.5-6.5A2 2 0 0 1 9.4 9h5.2a2 2 0 0 1 1.9 1.5L18 17M7 17v2M17 17v2M8.5 13.5h.01M15.5 13.5h.01" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-white">Votre trajet</p>
              <p className="text-xs text-ink-400">Itinéraire réel et tarifs officiels 2026</p>
            </div>
          </div>

          {/* Départ / arrivée avec tracé */}
          <div className="relative mt-6 space-y-3">
            <span className="pointer-events-none absolute bottom-[30px] left-[22px] top-[30px] w-px border-l-2 border-dotted border-gold-400/40" />
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 z-10 grid h-3.5 w-3.5 -translate-y-1/2 place-items-center rounded-full border-2 border-gold-400 bg-ink-950" />
              <label className="sr-only" htmlFor="sim-from">Départ</label>
              <AddressInput id="sim-from" name="pickup" placeholder="Départ : adresse, gare, aéroport…" value={pickup} onChange={setPickup} className={`${fieldCls} pl-11 pr-12`} />
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_12px_rgba(216,180,103,0.7)]" />
              <label className="sr-only" htmlFor="sim-to">Arrivée</label>
              <AddressInput id="sim-to" name="dropoff" placeholder="Arrivée : adresse, gare, aéroport…" value={dropoff} onChange={setDropoff} className={`${fieldCls} pl-11 pr-12`} />
            </div>
            <button
              type="button"
              onClick={swap}
              aria-label="Inverser départ et arrivée"
              className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-900 text-gold-300 transition hover:rotate-180 hover:border-gold-400/60"
            >
              <Icon d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
            </button>
          </div>

          {/* Lieux rapides */}
          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => fill(q)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ink-300 transition hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-300"
              >
                {q.replace("Aéroport d'", "").replace("Aéroport ", "")}
              </button>
            ))}
          </div>

          {/* Date, heure, passagers */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Date</span>
              <input type="date" className={fieldCls} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <div>
              <label htmlFor="sim-time" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Heure</label>
              <TimePicker id="sim-time" value={time} onChange={setTime} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Passagers</span>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
                <button type="button" aria-label="Un passager de moins" disabled={passengers <= 1} onClick={() => setPassengers((n) => Math.max(1, n - 1))} className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] text-lg text-white transition hover:bg-gold-400/20 disabled:opacity-30">−</button>
                <span className="font-display text-lg font-semibold text-white" aria-live="polite">{passengers}</span>
                <button type="button" aria-label="Un passager de plus" disabled={passengers >= 7} onClick={() => setPassengers((n) => Math.min(7, n + 1))} className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] text-lg text-white transition hover:bg-gold-400/20 disabled:opacity-30">+</button>
              </div>
            </div>
          </div>

          {/* Mode de prise en charge */}
          <div className="mt-5">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400">Prise en charge</span>
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1" role="radiogroup">
              {BOOKINGS.map((b) => (
                <button
                  key={b.v}
                  type="button"
                  role="radio"
                  aria-checked={booking === b.v}
                  onClick={() => setBooking(b.v)}
                  className={`rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-[13px] ${booking === b.v ? "bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-lg shadow-gold-500/20" : "text-ink-300 hover:bg-white/[0.06] hover:text-white"}`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ——— Résultat ——— */}
        <div className="relative border-t border-white/[0.08] bg-white/[0.03] p-5 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
          {!est && !loading && (
            <div className="relative flex h-full min-h-[150px] flex-col lg:min-h-[260px] items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-3xl bg-gold-400/10 text-gold-300 ring-1 ring-gold-400/20">
                <Icon d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" className="h-7 w-7" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-white">Votre estimation s&apos;affiche ici</p>
              <p className="mt-1 max-w-xs text-sm text-ink-400">Indiquez un départ et une arrivée : le prix est calculé instantanément.</p>
            </div>
          )}
          {!est && loading && (
            <div className="relative flex h-full min-h-[150px] flex-col lg:min-h-[260px] items-center justify-center gap-4">
              <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold-400/20 border-t-gold-400" />
              <p className="text-sm text-ink-300">Calcul de l&apos;itinéraire…</p>
            </div>
          )}
          {est && (
            <div className={`relative transition-opacity ${loading ? "opacity-50" : ""}`}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-gold-300">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                {fixed ? "Forfait officiel" : "Estimation au compteur"}
              </span>
              <p className="mt-4 font-display text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl">
                {fixed && est.amount != null ? eur(est.amount) : `${est.low}–${est.high} €`}
              </p>
              {fixed && <p className="mt-2 text-sm text-ink-300">{est.label}</p>}

              {(est.km != null || est.minutes != null) && (
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {est.km != null && (
                    <div className="rounded-2xl bg-white/[0.05] p-3 ring-1 ring-white/[0.06]">
                      <p className="text-[11px] uppercase tracking-wider text-ink-400">Distance</p>
                      <p className="font-display text-xl font-semibold text-white">{est.km.toFixed(1).replace(".", ",")} km</p>
                    </div>
                  )}
                  {est.minutes != null && (
                    <div className="rounded-2xl bg-white/[0.05] p-3 ring-1 ring-white/[0.06]">
                      <p className="text-[11px] uppercase tracking-wider text-ink-400">Durée</p>
                      <p className="font-display text-xl font-semibold text-white">≈ {est.minutes} min</p>
                    </div>
                  )}
                </div>
              )}

              {est.lines && est.lines.length > (fixed ? 1 : 0) && (
                <ul className="mt-5 space-y-2 rounded-2xl bg-black/20 p-4 text-sm ring-1 ring-white/[0.06]">
                  {est.lines.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4 text-ink-300">
                      <span>{l.label}</span>
                      <span className="max-w-[45%] text-right font-semibold text-white">{l.value != null ? eur(l.value) : l.note}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-xs leading-relaxed text-ink-400">{est.detail}</p>
              {(est.from || est.to) && <p className="mt-1 text-xs text-ink-400">Trajet calculé : {est.from} → {est.to}</p>}

              <Link
                href="/#reserver"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-4 text-sm font-bold uppercase tracking-[0.08em] text-ink-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:shadow-gold-500/40"
              >
                Réserver ce trajet
                <Icon d="M5 12h14M13 6l6 6-6 6" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
