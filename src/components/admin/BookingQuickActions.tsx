"use client";

import { useTransition } from "react";
import { setBookingStatus } from "@/app/admin/actions";

const NEXT: Record<string, { to: string; label: string } | undefined> = {
  NOUVELLE: { to: "CONFIRMEE", label: "Confirmer" },
  CONFIRMEE: { to: "EN_COURS", label: "Démarrer" },
  EN_COURS: { to: "TERMINEE", label: "Terminer" },
};

/** Bouton « étape suivante » d'une course : Confirmer → Démarrer → Terminer. */
export function BookingQuickActions({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition();
  const next = NEXT[status];
  if (!next) return null;
  return (
    <button
      disabled={pending}
      onClick={() => start(() => setBookingStatus(id, next.to))}
      className="btn-sm !border-gold-600 !text-gold-300 hover:!bg-gold-500 hover:!text-ink-950"
    >
      {pending ? "…" : next.label}
    </button>
  );
}
