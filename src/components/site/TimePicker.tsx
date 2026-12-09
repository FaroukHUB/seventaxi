"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const HOURS = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0"));
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

function parisNowPlus(min: number) {
  const d = new Date(Date.now() + min * 60000);
  const p = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(d);
  const h = p.find((x) => x.type === "hour")?.value ?? "00";
  const m = Number(p.find((x) => x.type === "minute")?.value ?? 0);
  const r = Math.ceil(m / 5) * 5;
  if (r === 60) return `${String((Number(h) + 1) % 24).padStart(2, "0")}:00`;
  return `${h.replace("24", "00")}:${String(r).padStart(2, "0")}`;
}

/** Sélecteur d'heure maison (heures + minutes par pas de 5), au style du site. */
export function TimePicker({
  id, name, value, onChange, invalid = false, className = "",
}: { id: string; name?: string; value: string; onChange: (v: string) => void; invalid?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const [h, m] = value ? value.split(":") : ["", ""];

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = prev; };
  }, [open]);

  const cell = (active: boolean) =>
    `rounded-xl py-2.5 text-sm font-semibold tabular-nums transition ${active ? "bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-md shadow-gold-500/20" : "text-ink-300 hover:bg-white/[0.08] hover:text-white"}`;

  return (
    <div className="relative">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-2xl border bg-white/[0.06] px-4 py-3.5 text-left text-[15px] outline-none transition focus-visible:ring-4 focus-visible:ring-gold-400/15 ${
          open ? "border-gold-400/70 bg-white/[0.09]" : invalid ? "border-rose-400/70" : "border-white/10 hover:border-white/25"
        } ${className}`}
      >
        <span className={value ? "font-semibold tabular-nums text-white" : "text-ink-400"}>{value || "Choisir"}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="h-[18px] w-[18px] text-gold-400" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
        </svg>
      </button>
      {invalid && !open && <p className="mt-1.5 text-xs text-rose-300">Choisissez une heure.</p>}

      {open && typeof document !== "undefined" && createPortal(
        <div className="theme-dark fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center" style={{ background: "rgba(0,0,0,.6)" }} onClick={() => setOpen(false)}>
          <div role="dialog" aria-label="Choisir l'heure" aria-modal="true" onClick={(e) => e.stopPropagation()} className="w-full max-w-sm animate-[sheetUp_.28s_ease-out] rounded-t-[28px] border border-white/10 bg-[#141311] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-20px_60px_-12px_rgba(0,0,0,0.8)] sm:rounded-[28px] sm:pb-5">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
          <div className="mb-4 flex items-center justify-between"><p className="font-display text-lg font-semibold text-white">Heure de prise en charge</p><span className="rounded-xl bg-white/[0.06] px-3 py-1 font-display text-lg font-bold tabular-nums text-gold-300">{value || "--:--"}</span></div>
          <div className="flex gap-2">
            {[["Au plus vite", 15], ["Dans 1 h", 60], ["Dans 2 h", 120]].map(([label, min]) => (
              <button key={label} type="button" onClick={() => { onChange(parisNowPlus(min as number)); setOpen(false); }} className="flex-1 rounded-full border border-gold-400/30 bg-gold-400/10 px-2 py-1.5 text-[11px] font-semibold text-gold-300 transition hover:bg-gold-400/20">
                {label}
              </button>
            ))}
          </div>
          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">Heure</p>
          <div className="grid grid-cols-6 gap-1">
            {HOURS.map((x) => (
              <button key={x} type="button" className={cell(x === h)} onClick={() => onChange(`${x}:${m || "00"}`)}>{x}</button>
            ))}
          </div>
          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">Minutes</p>
          <div className="grid grid-cols-6 gap-1">
            {MINUTES.map((x) => (
              <button key={x} type="button" className={cell(x === m)} onClick={() => { onChange(`${h || "12"}:${x}`); setOpen(false); }}>{x}</button>
            ))}
          </div>
        </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
