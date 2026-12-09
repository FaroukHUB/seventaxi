import { eur } from "@/lib/format";
import type { TripEstimate } from "./useEstimate";

export function EstimateBox({ est, loading, showLines = false }: { est: TripEstimate | null; loading: boolean; showLines?: boolean }) {
  if (!est) return loading ? <div className="mt-5 border border-gold-400/20 bg-gold-400/[0.06] p-4 text-sm text-ink-300">Calcul de l&apos;itinéraire…</div> : null;
  const fixed = est.type === "FORFAIT";
  return (
    <div className={`mt-5 border border-gold-400/20 bg-gold-400/[0.06] p-4 transition-opacity ${loading ? "opacity-60" : ""}`} aria-live="polite">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wider text-gold-300">{est.label}</p>
          <p className="mt-1 text-sm text-ink-300">{est.detail}</p>
        </div>
        {fixed && est.amount != null && <p className="font-display text-3xl text-white">{eur(est.amount)}</p>}
        {!fixed && est.low != null && (
          <p className="text-right font-display text-2xl leading-tight text-white sm:text-3xl">
            {est.low}–{est.high} €<span className="block text-[11px] font-normal uppercase tracking-wider text-ink-400">estimation</span>
          </p>
        )}
      </div>
      {showLines && est.lines && (
        <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-3 text-sm">
          {est.lines.map((l) => (
            <li key={l.label} className="flex justify-between gap-4 text-ink-300">
              <span>{l.label}</span>
              <span className="shrink-0 text-white">{l.value != null ? eur(l.value) : l.note}</span>
            </li>
          ))}
        </ul>
      )}
      {(est.from || est.to) && showLines && (
        <p className="mt-3 text-xs text-ink-400">Trajet calculé : {est.from} → {est.to}</p>
      )}
    </div>
  );
}
