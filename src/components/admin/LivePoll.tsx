"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Vérifie toutes les 30 s s'il y a de nouvelles demandes : son + notification + rafraîchissement. */
export function LivePoll({ initial }: { initial: number }) {
  const router = useRouter();
  const last = useRef(initial);
  const [toast, setToast] = useState<string | null>(null);
  const [perm, setPerm] = useState<NotificationPermission | "unsupported">("default");

  useEffect(() => {
    setPerm(typeof Notification === "undefined" ? "unsupported" : Notification.permission);
    const tick = async () => {
      try {
        const r = await fetch("/api/admin/poll", { cache: "no-store" });
        if (!r.ok) return;
        const { pending, latest } = await r.json();
        if (pending > last.current) {
          const msg = latest ? `Nouvelle demande : ${latest}` : "Nouvelle demande de réservation";
          setToast(msg);
          beep();
          if (typeof Notification !== "undefined" && Notification.permission === "granted")
            new Notification("Seven Taxi", { body: msg, icon: "/icon.png" });
          router.refresh();
        }
        last.current = pending;
      } catch {}
    };
    const id = setInterval(tick, 30000);
    const onVis = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", onVis);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", onVis); };
  }, [router]);

  return (
    <div className="no-print">
      {perm === "default" && (
        <button
          onClick={() => Notification.requestPermission().then(setPerm)}
          className="fixed bottom-20 right-4 z-40 border border-gold-600 bg-ink-950 px-3 py-2 text-xs text-gold-300 lg:bottom-4"
        >
          Activer les alertes de réservation
        </button>
      )}
      {toast && (
        <button onClick={() => { setToast(null); router.push("/admin/reservations?statut=NOUVELLE"); }} className="fixed left-1/2 top-4 z-50 -translate-x-1/2 border border-gold-500 bg-ink-900 px-5 py-3 text-sm text-white">
          <span className="mr-2 text-gold-400">●</span>{toast}
        </button>
      )}
    </div>
  );
}

function beep() {
  try {
    const ctx = new AudioContext();
    [0, 0.18].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.15, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.15);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.16);
    });
  } catch {}
}
