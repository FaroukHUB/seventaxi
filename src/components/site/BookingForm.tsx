"use client";

import { useRef, useState } from "react";
import { AddressInput } from "./AddressInput";
import { TimePicker } from "./TimePicker";
import { useEstimate } from "./useEstimate";
import type { Settings } from "@/lib/settings";
import { eur } from "@/lib/format";
import { SITE, whatsappLink } from "@/lib/site";
import { IconCard, IconCheck, IconPhone, IconWhatsApp } from "../icons";

type Props = {
  tariffs: Settings["tariffs"];
  pmrEnabled: boolean;
  onlinePayment: boolean;
  hotel?: boolean;
};

const QUICK = ["Aéroport Roissy-CDG", "Aéroport d'Orly", "Gare du Nord", "Gare de Lyon", "Disneyland Paris"];
const STEPS = [
  { title: "Où allez-vous ?", hint: "Départ et arrivée" },
  { title: "Quand et à combien ?", hint: "Date et passagers" },
  { title: "Des précisions ?", hint: "Facultatif" },
  { title: "Vos coordonnées", hint: "Pour la confirmation" },
  { title: "Dernière étape", hint: "Règlement et envoi" },
];

const fieldCls =
  "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-ink-400 outline-none transition focus:border-gold-400/70 focus:bg-white/[0.09] focus:ring-4 focus:ring-gold-400/15";
const labelCls = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400";

function Svg({ d, className = "h-4 w-4" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Stepper({ label, name, value, set, min, max, suffix }: { label: string; name: string; value: number; set: (n: number) => void; min: number; max: number; suffix?: string }) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
        <button type="button" aria-label={`${label} : un de moins`} disabled={value <= min} onClick={() => set(Math.max(min, value - 1))} className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-lg text-white transition hover:bg-gold-400/20 disabled:opacity-30">−</button>
        <span className="font-display text-xl font-semibold text-white" aria-live="polite">{value === max && suffix ? `${value}${suffix}` : value}</span>
        <button type="button" aria-label={`${label} : un de plus`} disabled={value >= max} onClick={() => set(Math.min(max, value + 1))} className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-lg text-white transition hover:bg-gold-400/20 disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

function Toggle({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <label className="group relative cursor-pointer">
      <input type="checkbox" name={name} className="peer sr-only" />
      <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-ink-300 transition group-hover:border-white/25 peer-checked:border-gold-400/60 peer-checked:bg-gold-400/15 peer-checked:text-gold-300 peer-focus-visible:ring-4 peer-focus-visible:ring-gold-400/20">
        <span className="grid h-4 w-4 place-items-center rounded-full border border-white/30 text-transparent transition group-has-[:checked]:border-gold-400 group-has-[:checked]:bg-gold-400 group-has-[:checked]:text-ink-950">
          <IconCheck size={10} strokeWidth={3.5} />
        </span>
        {children}
      </span>
    </label>
  );
}

function frDate(ymd: string) {
  if (!ymd) return "";
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

export function BookingForm({ pmrEnabled, onlinePayment, hotel = false }: Props) {
  const [step, setStep] = useState(0);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [payment, setPayment] = useState<"A_BORD" | "EN_LIGNE">("A_BORD");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [result, setResult] = useState<{ ref: string; summary: string } | null>(null);
  const [error, setError] = useState("");
  const panes = useRef<(HTMLDivElement | null)[]>([]);
  const top = useRef<HTMLDivElement | null>(null);

  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("");
  const [timeErr, setTimeErr] = useState(false);
  const { est, loading } = useEstimate({ pickup, dropoff, date, time, passengers });
  const fixed = est?.type === "FORFAIT";
  const last = STEPS.length - 1;

  const fill = (place: string) => (!pickup ? setPickup(place) : place !== pickup ? setDropoff(place) : null);
  const swap = () => { setPickup(dropoff); setDropoff(pickup); };

  function go(n: number) {
    setStep(n);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => panes.current[n]?.querySelector<HTMLElement>("input:not([type=hidden]):not(.sr-only),textarea")?.focus({ preventScroll: true }), 50);
  }

  function next() {
    if (step === 1 && !time) { setTimeErr(true); return; }
    const pane = panes.current[step];
    if (pane) {
      for (const el of pane.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea")) {
        if (!el.checkValidity()) { el.reportValidity(); return; }
      }
    }
    go(Math.min(last, step + 1));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < last) return next();
    setState("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    try {
      const r = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, paymentMode: payment, source: hotel ? "HOTEL" : "SITE" }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Erreur");
      setResult({
        ref: j.ref,
        summary: `Réservation ${j.ref} : ${data.pickup} → ${data.dropoff}, le ${data.date} à ${data.time}, ${data.passengers} passager(s).`,
      });
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
      setState("error");
    }
  }

  const shell =
    "theme-dark relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_70%_at_0%_0%,#2a2210_0%,#0f0e0c_45%,#0a0a09_100%)] shadow-[0_30px_80px_-30px_rgba(20,15,5,0.65)] ring-1 ring-gold-400/20";

  if (state === "done" && result) {
    return (
      <div className={`${shell} p-6 text-center sm:p-10`}>
        <div className="mx-auto grid size-20 place-items-center rounded-3xl bg-gold-400/15 text-gold-300 ring-1 ring-gold-400/30">
          <IconCheck size={36} />
        </div>
        <h3 className="mt-6 font-display text-3xl font-bold text-white">Demande bien reçue !</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-300">
          Référence <strong className="rounded-lg bg-white/10 px-2 py-0.5 text-white">{result.ref}</strong>. Nous vous confirmons la course par
          téléphone ou WhatsApp dans les plus brefs délais.
          {payment === "EN_LIGNE" && " Vous recevrez ensuite un lien de paiement sécurisé."}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappLink(`Bonjour, je viens de réserver sur le site. ${result.summary}`)} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 px-6 py-3.5 text-sm font-bold text-ink-950 shadow-lg shadow-gold-500/25">
            <IconWhatsApp size={18} /> Confirmer sur WhatsApp
          </a>
          <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white hover:border-gold-400/60"><IconPhone size={18} /> {SITE.phoneDisplay}</a>
        </div>
      </div>
    );
  }

  const pane = (i: number) => ({
    ref: (el: HTMLDivElement | null) => { panes.current[i] = el; },
    className: step === i ? "relative animate-[stepIn_.35s_ease-out]" : "hidden",
  });

  const priceTag = est && (
    <div className={`relative mt-5 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-br from-gold-400/15 via-gold-400/[0.06] to-transparent p-4 ring-1 ring-gold-400/25 transition-opacity ${loading ? "opacity-60" : ""}`} aria-live="polite">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-gold-300">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" /> {fixed ? "Forfait officiel" : "Estimation au compteur"}
        </span>
        <p className="mt-1.5 truncate text-xs text-ink-300">{fixed ? est.label : "Prix exact au taximètre réglementé"}</p>
      </div>
      <p className="shrink-0 font-display text-3xl font-bold leading-none tracking-tight text-white">
        {fixed && est.amount != null ? eur(est.amount) : `${est.low}–${est.high} €`}
      </p>
    </div>
  );

  return (
    <form onSubmit={submit} className={`${shell} scroll-mt-24 p-5 sm:p-8`}>
      <div ref={top} className="absolute -top-24" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

      {/* Progression */}
      <div className="relative">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
          <span className="text-gold-300">Étape {step + 1} sur {STEPS.length}</span>
          <span className="text-ink-400">{STEPS[step].hint}</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {STEPS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Étape ${i + 1} : ${s.title}`}
              disabled={i > step}
              onClick={() => go(i)}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= step ? "bg-gradient-to-r from-gold-300 to-gold-500" : "bg-white/10"}`}
            />
          ))}
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">{STEPS[step].title}</h3>
      </div>

      <div className="relative mt-5 min-h-[230px]">
        {/* 1. Trajet */}
        <div {...pane(0)}>
          <div className="relative space-y-3">
            <span className="pointer-events-none absolute bottom-[30px] left-[22px] top-[30px] w-px border-l-2 border-dotted border-gold-400/40" />
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-gold-400 bg-ink-950" />
              <label className="sr-only" htmlFor="pickup">Départ</label>
              <AddressInput id="pickup" name="pickup" required placeholder="Départ : adresse, gare, aéroport…" value={pickup} onChange={setPickup} className={`${fieldCls} pl-11 pr-12`} />
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_12px_rgba(216,180,103,0.7)]" />
              <label className="sr-only" htmlFor="dropoff">Arrivée</label>
              <AddressInput id="dropoff" name="dropoff" required placeholder="Arrivée : adresse, gare, aéroport…" value={dropoff} onChange={setDropoff} className={`${fieldCls} pl-11 pr-12`} />
            </div>
            <button type="button" onClick={swap} aria-label="Inverser départ et arrivée" className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-900 text-gold-300 transition hover:rotate-180 hover:border-gold-400/60">
              <Svg d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
            </button>
          </div>
          <p className="mt-4 text-xs text-ink-400">Ou choisissez un lieu fréquent :</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => fill(q)} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ink-300 transition hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-300">
                {q.replace("Aéroport d'", "").replace("Aéroport ", "")}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Quand / combien */}
        <div {...pane(1)}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} htmlFor="date">Date</label>
              <input id="date" name="date" type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} className={fieldCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="time">Heure</label>
              <TimePicker id="time" name="time" value={time} onChange={(v) => { setTime(v); setTimeErr(false); }} invalid={timeErr} />
            </div>
            <Stepper label="Passagers" name="passengers" value={passengers} set={setPassengers} min={1} max={7} />
            <Stepper label="Bagages" name="luggage" value={luggage} set={setLuggage} min={0} max={10} suffix="+" />
          </div>
          {priceTag}
          {!est && loading && <p className="mt-5 flex items-center gap-2 text-sm text-ink-400"><span className="h-4 w-4 animate-spin rounded-full border-2 border-gold-400/20 border-t-gold-400" /> Calcul du prix…</p>}
        </div>

        {/* 3. Précisions */}
        <div {...pane(2)}>
          <label className={labelCls} htmlFor="flightNumber">N° de vol / train</label>
          <input id="flightNumber" name="flightNumber" className={`${fieldCls} uppercase placeholder:normal-case`} placeholder="Ex. AF1234 / TGV 6201" />
          <div className="mt-4 flex flex-wrap gap-2">
            <Toggle name="nameBoard">Accueil pancarte nominative</Toggle>
            <Toggle name="childSeat">Siège enfant</Toggle>
            {pmrEnabled && <Toggle name="pmr">Passager en fauteuil roulant</Toggle>}
          </div>
          {pmrEnabled && <p className="mt-2 text-xs text-ink-400">Van TPMR : 1 fauteuil roulant + 5 passagers maximum.</p>}
          <label className={`${labelCls} mt-4`} htmlFor="notes">Autre chose à nous dire ?</label>
          <textarea id="notes" name="notes" rows={2} className={`${fieldCls} resize-none`} placeholder="Étapes, poussette, bagages volumineux, facture au nom de…" />
        </div>

        {/* 4. Coordonnées */}
        <div {...pane(3)}>
          <div className="grid gap-3 sm:grid-cols-2">
            {hotel && (
              <>
                <div>
                  <label className={labelCls} htmlFor="hotelName">Hôtel / entreprise</label>
                  <input id="hotelName" name="hotelName" required className={fieldCls} placeholder="Nom de l'établissement" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="roomNumber">Chambre / réf. client (facultatif)</label>
                  <input id="roomNumber" name="roomNumber" className={fieldCls} placeholder="Ex. 214" />
                </div>
              </>
            )}
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="name">Nom</label>
              <input id="name" name="name" required className={fieldCls} autoComplete="name" placeholder={hotel ? "Nom du client" : "Votre nom"} />
            </div>
            <div>
              <label className={labelCls} htmlFor="phone">Téléphone</label>
              <input id="phone" name="phone" type="tel" required className={fieldCls} autoComplete="tel" placeholder="06 12 34 56 78" />
            </div>
            <div>
              <label className={labelCls} htmlFor="email">E-mail (facultatif)</label>
              <input id="email" name="email" type="email" className={fieldCls} autoComplete="email" placeholder="Pour la facture" />
            </div>
          </div>
        </div>

        {/* 5. Règlement + récap */}
        <div {...pane(4)}>
          <div className="rounded-2xl bg-white/[0.04] p-4 text-sm ring-1 ring-white/[0.08]">
            <p className="flex items-start gap-2 text-white"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border-2 border-gold-400" />{pickup}</p>
            <p className="mt-1 flex items-start gap-2 text-white"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" />{dropoff}</p>
            <p className="mt-2 text-ink-400">{frDate(date)}{time && ` à ${time}`} · {passengers} passager{passengers > 1 ? "s" : ""} · {luggage} bagage{luggage > 1 ? "s" : ""}</p>
          </div>
          {priceTag}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <PayOption active={payment === "A_BORD"} onClick={() => setPayment("A_BORD")} title="Paiement à bord" desc="CB, sans contact, Apple/Google Pay ou espèces" />
            {onlinePayment && (
              <PayOption active={payment === "EN_LIGNE"} onClick={() => setPayment("EN_LIGNE")} title="Paiement en ligne" desc="Lien sécurisé envoyé après confirmation" />
            )}
          </div>
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-400">
            <input type="checkbox" required className="mt-0.5 size-4 shrink-0 rounded accent-gold-400" />
            J&apos;accepte que mes données soient utilisées pour traiter ma réservation (voir la politique de confidentialité et les CGV).
          </label>
        </div>
      </div>

      {/* anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {state === "error" && <p className="relative mt-4 rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-300 ring-1 ring-rose-400/20">{error}. Vous pouvez aussi nous appeler au {SITE.phoneDisplay}.</p>}

      {/* Navigation */}
      <div className="relative mt-6 flex gap-3">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} aria-label="Étape précédente" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 text-white transition hover:border-gold-400/60 hover:text-gold-300">
            <Svg d="M19 12H5M11 6l-6 6 6 6" className="h-5 w-5" />
          </button>
        )}
        {step < last ? (
          <button key="next" type="button" onClick={next} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 px-5 text-sm font-bold uppercase tracking-[0.08em] text-ink-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:shadow-gold-500/40">
            {step === 2 ? "Continuer" : "Suivant"} <Svg d="M5 12h14M13 6l6 6-6 6" />
          </button>
        ) : (
          <button key="submit" type="submit" disabled={state === "sending"} className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 px-5 text-sm font-bold uppercase tracking-[0.08em] text-ink-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:shadow-gold-500/40 disabled:translate-y-0 disabled:opacity-70">
            {state === "sending" ? (
              <><span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" /> Envoi…</>
            ) : (
              <>{hotel ? "Envoyer la réservation" : "Envoyer ma demande"} <Svg d="M5 12h14M13 6l6 6-6 6" /></>
            )}
          </button>
        )}
      </div>
      <p className="relative mt-3 text-center text-xs text-ink-400">
        Course urgente ? <a href={SITE.phoneHref} className="font-semibold text-gold-400 underline-offset-2 hover:underline">Appelez le {SITE.phoneDisplay}</a>
      </p>
    </form>
  );
}

function PayOption({ active, onClick, title, desc }: { active: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
        active ? "border-gold-400/60 bg-gold-400/10 shadow-[0_0_0_4px_rgba(216,180,103,0.08)]" : "border-white/10 bg-white/[0.03] hover:border-white/20"
      }`}
    >
      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${active ? "border-gold-400 bg-gold-400 text-ink-950" : "border-white/30"}`}>
        {active && <IconCheck size={12} strokeWidth={3} />}
      </span>
      <span>
        <span className="flex items-center gap-2 font-semibold text-white"><IconCard size={16} /> {title}</span>
        <span className="mt-0.5 block text-xs text-ink-400">{desc}</span>
      </span>
    </button>
  );
}
