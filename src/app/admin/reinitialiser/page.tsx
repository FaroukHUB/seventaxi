"use client";

import Link from "next/link";
import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { resetPassword } from "../actions";
import { Logo } from "@/components/site/Logo";

export default function Reinitialiser() {
  return (
    <Suspense>
      <ResetForm />
    </Suspense>
  );
}

function ResetForm() {
  const token = useSearchParams().get("token") || "";
  const [state, action, pending] = useActionState(resetPassword, null);
  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <form action={action} className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-10 font-display text-4xl text-white">Nouveau mot de passe</h1>
        <input type="hidden" name="token" value={token} />
        <div className="mt-8 space-y-4">
          <div>
            <label className="label" htmlFor="next">Nouveau mot de passe</label>
            <input id="next" name="next" type="password" required minLength={10} autoComplete="new-password" className="field" />
          </div>
          <div>
            <label className="label" htmlFor="confirm">Confirmer</label>
            <input id="confirm" name="confirm" type="password" required minLength={10} autoComplete="new-password" className="field" />
          </div>
        </div>
        {state?.error && <p className="mt-4 text-sm text-rose-300">{state.error}</p>}
        <button disabled={pending} className="btn-call mt-8 w-full">{pending ? "Enregistrement…" : "Enregistrer"}</button>
        <p className="mt-5 text-center text-sm"><Link href="/admin/mot-de-passe-oublie" className="text-ink-400 hover:text-gold-400">Demander un nouveau lien</Link></p>
      </form>
    </main>
  );
}
