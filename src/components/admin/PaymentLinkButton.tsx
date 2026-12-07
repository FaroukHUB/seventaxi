"use client";

import { useState, useTransition } from "react";
import { createPaymentLink } from "@/app/admin/actions";

export function PaymentLinkButton({ id, existing }: { id: string; existing: string | null }) {
  const [pending, start] = useTransition();
  const [url, setUrl] = useState(existing);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  return (
    <div className="space-y-2">
      {url ? (
        <div className="flex gap-2">
          <input readOnly value={url} className="field-sm text-xs" />
          <button
            type="button"
            className="btn-sm shrink-0"
            onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          >
            {copied ? "Copié" : "Copier"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={pending}
          className="btn-sm w-full"
          onClick={() =>
            start(async () => {
              setErr("");
              const r = await createPaymentLink(id);
              if (r && "error" in r && r.error) setErr(r.error);
              else if (r && "url" in r && r.url) setUrl(r.url);
            })
          }
        >
          {pending ? "Création…" : "Générer un lien de paiement Stripe"}
        </button>
      )}
      {err && <p className="text-xs text-amber-300">{err}</p>}
    </div>
  );
}
