"use client";

import { useActionState, useRef, useEffect } from "react";
import { changePassword } from "@/app/admin/actions";

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state && "ok" in state) ref.current?.reset(); }, [state]);
  return (
    <form ref={ref} action={action} className="grid gap-4 p-5 md:grid-cols-3">
      <div>
        <label className="label" htmlFor="current">Mot de passe actuel</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className="field-sm" />
      </div>
      <div>
        <label className="label" htmlFor="next">Nouveau mot de passe</label>
        <input id="next" name="next" type="password" required minLength={10} autoComplete="new-password" className="field-sm" />
      </div>
      <div>
        <label className="label" htmlFor="confirm">Confirmer</label>
        <input id="confirm" name="confirm" type="password" required minLength={10} autoComplete="new-password" className="field-sm" />
      </div>
      <div className="flex flex-wrap items-center justify-end gap-4 md:col-span-3">
        {state && "error" in state && <p className="text-sm text-rose-300">{state.error}</p>}
        {state && "ok" in state && <p className="text-sm text-emerald-300">Mot de passe modifié.</p>}
        <button disabled={pending} className="btn-sm">{pending ? "Enregistrement…" : "Changer le mot de passe"}</button>
      </div>
    </form>
  );
}
