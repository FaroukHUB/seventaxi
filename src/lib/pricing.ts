import type { Settings } from "./settings";

export type Estimate = {
  type: "FORFAIT" | "COMPTEUR";
  amount: number | null;
  label: string;
  detail: string;
};

const RIVE_GAUCHE = ["75005", "75006", "75007", "75013", "75014", "75015"];
const RIVE_GAUCHE_WORDS = [
  "rive gauche", "saint-germain", "montparnasse", "quartier latin", "invalides",
  "tour eiffel", "gare d'austerlitz", "austerlitz", "denfert", "place d'italie",
];

export function detectAirport(s: string): "CDG" | "ORLY" | "BEAUVAIS" | null {
  const t = s.toLowerCase();
  if (/(cdg|roissy|charles[\s-]*de[\s-]*gaulle)/.test(t)) return "CDG";
  if (/orly/.test(t)) return "ORLY";
  if (/beauvais|till[ée]/.test(t)) return "BEAUVAIS";
  return null;
}

export function detectParis(s: string): "RD" | "RG" | null {
  const t = s.toLowerCase();
  const cp = t.match(/\b75(0\d\d|116)\b/);
  if (cp) return RIVE_GAUCHE.includes(cp[0]) ? "RG" : "RD";
  const arr = t.match(/paris\s*(\d{1,2})\s*(e|er|ème|eme)?\b/);
  if (arr) {
    const n = Number(arr[1]);
    return [5, 6, 7, 13, 14, 15].includes(n) ? "RG" : "RD";
  }
  if (RIVE_GAUCHE_WORDS.some((w) => t.includes(w))) return "RG";
  if (/\bparis\b/.test(t)) return "RD";
  return null;
}

/** Estimation indicative basée sur les forfaits aéroports officiels Paris. */
export function estimateFare(
  pickup: string,
  dropoff: string,
  passengers: number,
  t: Settings["tariffs"],
): Estimate {
  const extra = Math.max(0, passengers - 4) * t.extraPassenger;
  const a1 = detectAirport(pickup);
  const a2 = detectAirport(dropoff);
  const airport = a1 ?? a2;
  const other = a1 ? dropoff : pickup;
  const paris = detectParis(other);

  if (airport && airport !== "BEAUVAIS" && paris && !(a1 && a2)) {
    const base =
      airport === "CDG"
        ? paris === "RG" ? t.cdgRiveGauche : t.cdgRiveDroite
        : paris === "RG" ? t.orlyRiveGauche : t.orlyRiveDroite;
    const rive = paris === "RG" ? "rive gauche" : "rive droite";
    return {
      type: "FORFAIT",
      amount: base + extra,
      label: `Forfait ${airport === "CDG" ? "Roissy-CDG" : "Orly"} ↔ Paris ${rive}`,
      detail:
        extra > 0
          ? `${base.toFixed(2)} € + ${passengers - 4} passager(s) supplémentaire(s) × ${t.extraPassenger.toFixed(2)} €`
          : "Prix fixe officiel, bagages inclus, quel que soit le trafic.",
    };
  }
  return {
    type: "COMPTEUR",
    amount: null,
    label: "Tarif au compteur réglementé",
    detail:
      extra > 0
        ? `Prix selon taximètre + supplément de ${extra.toFixed(2)} € (à partir du 5e passager). Devis gratuit sur demande.`
        : "Prix selon taximètre (tarif préfectoral). Devis gratuit sur demande.",
  };
}

/** Durée estimée d'une course (minutes), pour détecter les conflits de planning. */
export function estimatedDuration(pickup: string, dropoff: string) {
  const a = detectAirport(pickup) || detectAirport(dropoff);
  if (a === "BEAUVAIS") return 120;
  if (a === "CDG") return 75;
  if (a === "ORLY") return 65;
  if (/disney|marne-la-vall|chessy/i.test(pickup + dropoff)) return 75;
  if (/versailles/i.test(pickup + dropoff)) return 60;
  return 50;
}
