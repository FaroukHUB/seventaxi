"use client";

import { Suspense, useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { login } from "../actions";
import { Logo } from "@/components/site/Logo";

export default function Login() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const reset = useSearchParams().get("reinitialise");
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
        {reset && !state?.error && <p className="mt-4 text-sm text-emerald-300">Mot de passe modifié. Connectez-vous avec le nouveau.</p>}
        {state?.error && <p className="mt-4 text-sm text-rose-300">{state.error}</p>}
        <button disabled={pending} className="btn-call mt-8 w-full">{pending ? "Connexion…" : "Se connecter"}</button>
        <p className="mt-5 text-center text-sm"><Link href="/admin/mot-de-passe-oublie" className="text-ink-400 hover:text-gold-400">Mot de passe oublié ?</Link></p>
      </form>
    </main>
  );
}
