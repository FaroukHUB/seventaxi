"use client";

import { useState } from "react";

const eur0 = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

type Month = { key: string; label: string; ca: number; exp: number; rides: number; net: number };

/** Histogramme du chiffre d'affaires mensuel (une seule série), avec info-bulle au survol. */
export function RevenueChart({ months, goal }: { months: Month[]; goal: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720, H = 220, padL = 44, padB = 26, padT = 12;
  const max = Math.max(goal, ...months.map((m) => m.ca), 1) * 1.1;
  const bw = (W - padL) / months.length;
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round((max * t) / 100) * 100);
  const h = hover != null ? months[hover] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Chiffre d'affaires des 12 derniers mois">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,.06)" />
            <text x={padL - 8} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#98928a">{t >= 1000 ? `${t / 1000}k` : t}</text>
          </g>
        ))}
        {goal > 0 && (
          <g>
            <line x1={padL} x2={W} y1={y(goal)} y2={y(goal)} stroke="#c49a45" strokeDasharray="4 4" strokeOpacity=".7" />
            <text x={W - 4} y={y(goal) - 5} textAnchor="end" fontSize="10" fill="#d8b467">Objectif {eur0(goal)}</text>
          </g>
        )}
        {months.map((m, i) => {
          const x = padL + i * bw + bw * 0.22;
          const w = bw * 0.56;
          const top = y(m.ca);
          const last = i === months.length - 1;
          return (
            <g key={m.key} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={padL + i * bw} y={padT} width={bw} height={H - padT - padB} fill="transparent" />
              {m.ca > 0 && (
                <path
                  d={`M${x},${H - padB} V${top + 3} q0,-3 3,-3 h${w - 6} q3,0 3,3 V${H - padB} Z`}
                  fill={last ? "#d8b467" : hover === i ? "#c49a45" : "#7a5e25"}
                />
              )}
              <text x={padL + i * bw + bw / 2} y={H - 8} textAnchor="middle" fontSize="10" fill={last ? "#ead39a" : "#98928a"}>{m.label}</text>
            </g>
          );
        })}
      </svg>
      {h && (
        <div className="pointer-events-none absolute top-0 border border-white/10 bg-ink-950 px-3 py-2 text-xs" style={{ left: `${((hover! + 0.5) / months.length) * 88 + 6}%`, transform: "translateX(-50%)" }}>
          <p className="font-semibold capitalize text-white">{h.label} {h.key.slice(0, 4)}</p>
          <p className="text-ink-300">CA : <strong className="text-white">{eur0(h.ca)}</strong></p>
          <p className="text-ink-300">Dépenses : {eur0(h.exp)}</p>
          <p className="text-ink-300">Résultat : <strong className={h.net >= 0 ? "text-emerald-300" : "text-rose-300"}>{eur0(h.net)}</strong></p>
          <p className="text-ink-400">{h.rides} course(s)</p>
        </div>
      )}
    </div>
  );
}

const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

/** Carte de chaleur de la demande (séquentiel, une teinte). */
export function DemandHeatmap({ heat, slots }: { heat: number[][]; slots: string[] }) {
  const [hover, setHover] = useState<string | null>(null);
  const max = Math.max(1, ...heat.flat());
  return (
    <div>
      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `34px repeat(${slots.length}, 1fr)` }}>
        <span />
        {slots.map((s) => <span key={s} className="pb-1 text-center text-[9px] text-ink-400">{s}</span>)}
        {heat.map((row, d) => (
          <div key={d} className="contents">
            <span className="self-center text-[10px] text-ink-400">{DAYS[d]}</span>
            {row.map((v, s) => (
              <div
                key={s}
                onMouseEnter={() => setHover(`${DAYS[d]} ${slots[s]} : ${v} course(s)`)}
                onMouseLeave={() => setHover(null)}
                className="h-7"
                style={{ background: v === 0 ? "rgba(255,255,255,.03)" : `rgba(216,180,103,${0.12 + (v / max) * 0.85})` }}
                title={`${DAYS[d]} ${slots[s]} : ${v}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 h-4 text-xs text-ink-300">{hover ?? "Survolez une case pour le détail"}</p>
    </div>
  );
}
