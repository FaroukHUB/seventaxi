"use client";

import { useEffect, useState } from "react";
import type { Estimate } from "@/lib/pricing";

export type TripEstimate = Estimate & { from?: string; to?: string };

/** Demande l'estimation au serveur (itinéraire réel + tarifs du jour), avec un léger délai pendant la saisie. */
export function useEstimate(q: { pickup: string; dropoff: string; date: string; time: string; passengers: number; booking?: string }) {
  const [est, setEst] = useState<TripEstimate | null>(null);
  const [loading, setLoading] = useState(false);
  const key = JSON.stringify(q);
  useEffect(() => {
    if (q.pickup.trim().length < 3 || q.dropoff.trim().length < 3 || !q.date || !q.time) {
      setEst(null);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const r = await fetch("/api/estimate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...q, booking: q.booking || "AUTO" }),
          signal: ctrl.signal,
        });
        if (r.ok) setEst(await r.json());
      } catch {
        /* requête annulée */
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 700);
    return () => { clearTimeout(t); ctrl.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { est, loading };
}
