"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { IconCheck } from "../icons";

const fieldCls =
  "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-ink-400 outline-none transition focus:border-gold-400/70 focus:bg-white/[0.09] focus:ring-4 focus:ring-gold-400/15";
const labelCls = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-400";
const shell =
  "theme-dark relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_70%_at_0%_0%,#2a2210_0%,#0f0e0c_45%,#0a0a09_100%)] shadow-[0_30px_80px_-30px_rgba(20,15,5,0.65)] ring-1 ring-gold-400/20";

const TOPICS = ["Devis longue distance", "Mise à disposition", "Événement / groupe", "Autre question"];

export function ContactForm({ kind, title, subtitle }: { kind: "CONTACT" | "PARTENAIRE"; title?: string; subtitle?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [topic, setTopic] = useState("");
  const partner = kind === "PARTENAIRE";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (topic) data.message = `[${topic}] ${data.message}`;
    const r = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, kind }),
    }).catch(() => null);
    setState(r?.ok ? "done" : "error");
  }

  if (state === "done")
    return (
      <div className={`${shell} p-6 text-center sm:p-10`}>
        <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-gold-400/15 text-gold-300 ring-1 ring-gold-400/30">
          <IconCheck size={30} />
        </div>
        <p className="mt-5 font-display text-2xl font-bold text-white">Message bien reçu !</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink-300">Merci, nous revenons vers vous très vite.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className={`${shell} p-5 sm:p-8`}>
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
      {title && (
        <div className="relative mb-6">
          <p className="font-display text-xl font-semibold text-white">{title}</p>
          {subtitle && <p className="mt-1 text-sm text-ink-400">{subtitle}</p>}
        </div>
      )}

      {!partner && (
        <div className="relative mb-5">
          <span className={labelCls}>Sujet</span>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(topic === t ? "" : t)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${topic === t ? "border-gold-400/60 bg-gold-400/15 text-gold-300" : "border-white/10 bg-white/[0.04] text-ink-300 hover:border-white/25"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative grid gap-3 sm:grid-cols-2">
        <div className={partner ? "" : "sm:col-span-2"}>
          <label className={labelCls} htmlFor={`${kind}-name`}>Nom *</label>
          <input id={`${kind}-name`} name="name" required placeholder="Votre nom" className={fieldCls} autoComplete="name" />
        </div>
        {partner && (
          <div>
            <label className={labelCls} htmlFor={`${kind}-company`}>Établissement / société *</label>
            <input id={`${kind}-company`} name="company" required placeholder="Nom de l'établissement" className={fieldCls} />
          </div>
        )}
        <div>
          <label className={labelCls} htmlFor={`${kind}-email`}>E-mail *</label>
          <input id={`${kind}-email`} name="email" type="email" required placeholder="vous@exemple.fr" className={fieldCls} autoComplete="email" />
        </div>
        <div>
          <label className={labelCls} htmlFor={`${kind}-phone`}>Téléphone</label>
          <input id={`${kind}-phone`} name="phone" type="tel" placeholder="06 12 34 56 78" className={fieldCls} autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor={`${kind}-message`}>{partner ? "Vos besoins *" : "Message *"}</label>
          <textarea
            id={`${kind}-message`}
            name="message"
            required
            rows={partner ? 3 : 5}
            placeholder={partner ? "Volume estimé, types de trajets, facturation…" : "Trajet, date, nombre de passagers, question…"}
            className={`${fieldCls} resize-none`}
          />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {state === "error" && (
        <p className="relative mt-4 rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-300 ring-1 ring-rose-400/20">
          Envoi impossible pour le moment. Appelez-nous au {SITE.phoneDisplay}.
        </p>
      )}

      <button
        disabled={state === "sending"}
        className="relative mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 px-5 py-4 text-sm font-bold uppercase tracking-[0.08em] text-ink-950 shadow-lg shadow-gold-500/25 transition hover:-translate-y-0.5 hover:shadow-gold-500/40 disabled:translate-y-0 disabled:opacity-70"
      >
        {state === "sending" ? (
          <><span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" /> Envoi…</>
        ) : (
          <>
            {partner ? "Demander l'ouverture d'un compte" : "Envoyer le message"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </>
        )}
      </button>
    </form>
  );
}
