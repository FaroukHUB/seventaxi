"use client";

import { useMemo, useState } from "react";
import { estimateFare } from "@/lib/pricing";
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

const SUGGESTIONS = [
  "Aéroport Roissy-CDG", "Aéroport d'Orly", "Aéroport de Beauvais", "Gare du Nord", "Gare de Lyon",
  "Gare Montparnasse", "Gare de l'Est", "Gare Saint-Lazare", "La Défense", "Bezons",
  "Disneyland Paris", "Château de Versailles",
];

export function BookingForm({ tariffs, pmrEnabled, onlinePayment, hotel = false }: Props) {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [passengers, setPassengers] = useState(4);
  const [payment, setPayment] = useState<"A_BORD" | "EN_LIGNE">("A_BORD");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [result, setResult] = useState<{ ref: string; summary: string } | null>(null);
  const [error, setError] = useState("");

  const estimate = useMemo(
    () => (pickup && dropoff ? estimateFare(pickup, dropoff, passengers, tariffs) : null),
    [pickup, dropoff, passengers, tariffs],
  );

  const today = new Date().toISOString().slice(0, 10);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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

  if (state === "done" && result) {
    return (
      <div className="card p-6 text-center sm:p-10">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-gold-500/15 text-gold-400">
          <IconCheck size={32} />
        </div>
        <h3 className="mt-5 font-display text-3xl text-white">Demande bien reçue !</h3>
        <p className="mt-2 text-ink-300">
          Référence <strong className="text-white">{result.ref}</strong>. Nous vous confirmons la course par
          téléphone ou WhatsApp dans les plus brefs délais.
          {payment === "EN_LIGNE" && " Vous recevrez ensuite un lien de paiement sécurisé."}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappLink(`Bonjour, je viens de réserver sur le site. ${result.summary}`)} target="_blank" rel="noopener" className="btn-call">
            <IconWhatsApp size={18} /> Confirmer sur WhatsApp
          </a>
          <a href={SITE.phoneHref} className="btn-ghost"><IconPhone size={18} /> {SITE.phoneDisplay}</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card relative overflow-hidden p-5 sm:p-8">
      <datalist id="lieux">{SUGGESTIONS.map((s) => <option key={s} value={s} />)}</datalist>

      {hotel && (
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="hotelName">Hôtel / entreprise *</label>
            <input id="hotelName" name="hotelName" required className="field" placeholder="Nom de l'établissement" />
          </div>
          <div>
            <label className="label" htmlFor="roomNumber">Chambre / référence client</label>
            <input id="roomNumber" name="roomNumber" className="field" placeholder="Ex. 214" />
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="pickup">Départ *</label>
          <input id="pickup" name="pickup" required list="lieux" className="field" placeholder="Adresse, gare, aéroport…" value={pickup} onChange={(e) => setPickup(e.target.value)} autoComplete="street-address" />
        </div>
        <div>
          <label className="label" htmlFor="dropoff">Arrivée *</label>
          <input id="dropoff" name="dropoff" required list="lieux" className="field" placeholder="Adresse, gare, aéroport…" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="date">Date *</label>
            <input id="date" name="date" type="date" required min={today} defaultValue={today} className="field" />
          </div>
          <div>
            <label className="label" htmlFor="time">Heure *</label>
            <input id="time" name="time" type="time" required className="field" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="passengers">Passagers</label>
            <select id="passengers" name="passengers" className="field" value={passengers} onChange={(e) => setPassengers(Number(e.target.value))}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="luggage">Bagages</label>
            <select id="luggage" name="luggage" className="field" defaultValue={4}>
              {Array.from({ length: 11 }, (_, n) => <option key={n} value={n}>{n === 10 ? "10+" : n}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="flightNumber">N° de vol / train</label>
          <input id="flightNumber" name="flightNumber" className="field uppercase" placeholder="Ex. AF1234 / TGV 6201" />
        </div>
        <div>
          <label className="label" htmlFor="name">Nom *</label>
          <input id="name" name="name" required className="field" autoComplete="name" placeholder={hotel ? "Nom du client" : "Votre nom"} />
        </div>
        <div>
          <label className="label" htmlFor="phone">Téléphone *</label>
          <input id="phone" name="phone" type="tel" required className="field" autoComplete="tel" placeholder="06 12 34 56 78" />
        </div>
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" className="field" autoComplete="email" placeholder="Pour la confirmation et la facture" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-300">
        <label className="flex items-center gap-2"><input type="checkbox" name="nameBoard" className="size-4 accent-gold-400" /> Accueil pancarte nominative</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="childSeat" className="size-4 accent-gold-400" /> Siège enfant</label>
        {pmrEnabled && <label className="flex items-center gap-2"><input type="checkbox" name="pmr" className="size-4 accent-gold-400" /> Passager en fauteuil roulant (van TPMR, 1 fauteuil + 5 passagers max)</label>}
      </div>

      <div className="mt-4">
        <label className="label" htmlFor="notes">Précisions</label>
        <textarea id="notes" name="notes" rows={2} className="field" placeholder="Étapes, poussette, bagages volumineux, facture au nom de…" />
      </div>

      {/* Estimation */}
      {estimate && (
        <div className="mt-5 flex items-start gap-4 border border-gold-400/20 bg-gold-400/[0.06] p-4">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-wider text-gold-300">{estimate.label}</p>
            <p className="mt-1 text-sm text-ink-300">{estimate.detail}</p>
          </div>
          {estimate.amount != null && (
            <p className="font-display text-3xl text-white">{eur(estimate.amount)}</p>
          )}
        </div>
      )}

      {/* Mode de règlement */}
      <fieldset className="mt-5">
        <legend className="label">Mode de règlement</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <PayOption active={payment === "A_BORD"} onClick={() => setPayment("A_BORD")} title="Paiement à bord" desc="CB, sans contact, Apple/Google Pay ou espèces" />
          {onlinePayment && (
            <PayOption active={payment === "EN_LIGNE"} onClick={() => setPayment("EN_LIGNE")} title="Paiement en ligne sécurisé" desc="Lien de paiement envoyé après confirmation du prix" />
          )}
        </div>
      </fieldset>

      <label className="mt-5 flex items-start gap-2 text-xs text-ink-400">
        <input type="checkbox" required className="mt-0.5 size-4 accent-gold-400" />
        J&apos;accepte que mes données soient utilisées pour traiter ma réservation (voir la politique de confidentialité et les CGV).
      </label>
      {/* anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {state === "error" && <p className="mt-4 bg-rose-500/10 p-3 text-sm text-rose-300">{error}. Vous pouvez aussi nous appeler au {SITE.phoneDisplay}.</p>}

      <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full !py-4 text-base">
        {state === "sending" ? "Envoi…" : hotel ? "Envoyer la réservation prioritaire" : "Envoyer ma demande de réservation"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-400">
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
      className={`flex items-start gap-3 border p-4 text-left transition ${
        active ? "border-gold-400/60 bg-gold-400/10" : "border-white/10 bg-white/[0.03] hover:border-white/20"
      }`}
    >
      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${active ? "border-gold-400 bg-gold-400 text-ink-950" : "border-white/30"}`}>
        {active && <IconCheck size={12} strokeWidth={3} />}
      </span>
      <span>
        <span className="flex items-center gap-2 font-medium text-white"><IconCard size={16} /> {title}</span>
        <span className="mt-0.5 block text-xs text-ink-400">{desc}</span>
      </span>
    </button>
  );
}
