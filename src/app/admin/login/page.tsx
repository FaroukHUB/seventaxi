"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { Logo } from "@/components/site/Logo";

export default function Login() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <form action={action} className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-10 font-display text-4xl text-white">Espace gestion</h1>
        <p className="mt-2 text-sm text-ink-400">Réservations, planning, factures.</p>
        <div className="mt-8 space-y-4">
          <div>
            <label className="label" htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" required autoComplete="username" className="field" />
          </div>
          <div>
            <label className="label" htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
          </div>
        </div>
        {state?.error && <p className="mt-4 text-sm text-rose-300">{state.error}</p>}
        <button disabled={pending} className="btn-call mt-8 w-full">{pending ? "Connexion…" : "Se connecter"}</button>
      </form>
    </main>
  );
}
