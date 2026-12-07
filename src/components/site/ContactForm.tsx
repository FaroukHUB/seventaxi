"use client";

import { useState } from "react";

export function ContactForm({ kind }: { kind: "CONTACT" | "PARTENAIRE" }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, kind }),
    }).catch(() => null);
    setState(r?.ok ? "done" : "error");
  }

  if (state === "done")
    return <p className="bg-gold-500/10 p-4 text-sm text-gold-400">Merci, message bien reçu. Nous revenons vers vous très vite.</p>;

  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Nom *" className="field" autoComplete="name" />
        {kind === "PARTENAIRE" ? (
          <input name="company" required placeholder="Établissement / société *" className="field" />
        ) : (
          <input name="phone" type="tel" placeholder="Téléphone" className="field" autoComplete="tel" />
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="email" type="email" required placeholder="E-mail *" className="field" autoComplete="email" />
        {kind === "PARTENAIRE" && <input name="phone" type="tel" placeholder="Téléphone" className="field" />}
      </div>
      <textarea name="message" required rows={kind === "PARTENAIRE" ? 2 : 4} placeholder={kind === "PARTENAIRE" ? "Volume estimé, besoins…" : "Votre message *"} className="field" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && <p className="text-sm text-rose-300">Envoi impossible, merci de nous appeler.</p>}
      <button disabled={state === "sending"} className="btn-ghost">{state === "sending" ? "Envoi…" : "Envoyer"}</button>
    </form>
  );
}
