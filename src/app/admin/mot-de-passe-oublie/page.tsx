"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "../actions";
import { Logo } from "@/components/site/Logo";

export default function MotDePasseOublie() {
  const [state, action, pending] = useActionState(requestPasswordReset, null);
  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <form action={action} className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-10 font-display text-4xl text-white">Mot de passe oublié</h1>
        <p className="mt-2 text-sm text-ink-400">Un lien pour choisir un nouveau mot de passe sera envoyé par e-mail.</p>
        <div className="mt-8">
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required autoComplete="username" className="field" />
        </div>
        {state && "error" in state && <p className="mt-4 text-sm text-rose-300">{state.error}</p>}
        {state && "ok" in state && <p className="mt-4 text-sm text-emerald-300">{state.ok}</p>}
        <button disabled={pending} className="btn-call mt-8 w-full">{pending ? "Envoi…" : "Envoyer le lien"}</button>
        <p className="mt-5 text-center text-sm"><Link href="/admin/login" className="text-ink-400 hover:text-gold-400">Retour à la connexion</Link></p>
      </form>
    </main>
  );
}
