import type { Settings } from "./settings";

type Tariffs = Settings["tariffs"];

export type Estimate = {
  type: "FORFAIT" | "COMPTEUR";
  amount: number | null;
  label: string;
  detail: string;
  low?: number;
  high?: number;
  lines?: { label: string; value: number | null; note?: string }[];
  km?: number;
  minutes?: number;
};

export const RIVE_GAUCHE_CP = ["75005", "75006", "75007", "75013", "75014", "75015"];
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
  if (cp) return RIVE_GAUCHE_CP.includes(cp[0]) ? "RG" : "RD";
  const arr = t.match(/paris\s*(\d{1,2})\s*(e|er|ème|eme)?\b/);
  if (arr) {
    const n = Number(arr[1]);
    return [5, 6, 7, 13, 14, 15].includes(n) ? "RG" : "RD";
  }
  if (RIVE_GAUCHE_WORDS.some((w) => t.includes(w))) return "RG";
  if (/\bparis\b/.test(t)) return "RD";
  return null;
}

/* ---------------- Forfaits aéroports ---------------- */

export function forfait(
  airport: "CDG" | "ORLY",
  rive: "RD" | "RG",
  passengers: number,
  t: Tariffs,
): Estimate {
  const extraN = Math.max(0, passengers - 4);
  const extra = extraN * t.extraPassenger;
  const base =
    airport === "CDG"
      ? rive === "RG" ? t.cdgRiveGauche : t.cdgRiveDroite
      : rive === "RG" ? t.orlyRiveGauche : t.orlyRiveDroite;
  const name = `Forfait ${airport === "CDG" ? "Roissy-CDG" : "Orly"} ↔ Paris ${rive === "RG" ? "rive gauche" : "rive droite"}`;
  return {
    type: "FORFAIT",
    amount: base + extra,
    label: name,
    detail:
      extraN > 0
        ? `${base.toFixed(2).replace(".", ",")} € + ${extraN} passager(s) supplémentaire(s) × ${t.extraPassenger.toFixed(2).replace(".", ",")} €`
        : "Prix fixe officiel, bagages inclus, quel que soit le trafic.",
    lines: [
      { label: name, value: base },
      ...(extraN > 0 ? [{ label: `Supplément passager × ${extraN} (à partir du 5e)`, value: extra }] : []),
    ],
  };
}

/** Estimation immédiate à partir du texte seul (forfaits uniquement). */
export function estimateFare(pickup: string, dropoff: string, passengers: number, t: Tariffs): Estimate {
  const a1 = detectAirport(pickup);
  const a2 = detectAirport(dropoff);
  const airport = a1 ?? a2;
  const paris = detectParis(a1 ? dropoff : pickup);
  if (airport && airport !== "BEAUVAIS" && paris && !(a1 && a2)) return forfait(airport, paris, passengers, t);
  const extra = Math.max(0, passengers - 4) * t.extraPassenger;
  return {
    type: "COMPTEUR",
    amount: null,
    label: "Tarif au compteur réglementé",
    detail:
      extra > 0
        ? `Prix selon taximètre + supplément de ${extra.toFixed(2).replace(".", ",")} € (à partir du 5e passager).`
        : "Prix selon taximètre (tarif préfectoral).",
  };
}

/* ---------------- Tarifs A / B / C ---------------- */

export type Zone = "PARIS" | "SUBURB" | "OUTSIDE";
export type Period = "A" | "B" | "C";

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(y, month - 1, day);
}

/** Jours fériés en France métropolitaine (AAAA-MM-JJ). */
export function isHoliday(ymd: string) {
  const [y] = ymd.split("-").map(Number);
  const fixed = ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"];
  if (fixed.includes(ymd.slice(5))) return true;
  const e = easter(y);
  const day = 86_400_000;
  return [e + day, e + 39 * day, e + 50 * day].some((t) => new Date(t).toISOString().slice(0, 10) === ymd);
}

/** Tarif applicable selon la zone, le jour et l'heure (heure de Paris). */
export function tariffPeriod(ymd: string, hhmm: string, zone: Zone): Period {
  if (zone === "OUTSIDE") return "C";
  const [y, m, d] = ymd.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = dimanche
  const h = Number(hhmm.slice(0, 2)) + Number(hhmm.slice(3, 5)) / 60;
  const sunday = dow === 0 || isHoliday(ymd);
  if (zone === "PARIS") {
    if (sunday) return h < 7 ? "C" : "B";
    return h >= 10 && h < 17 ? "A" : "B";
  }
  // Zone suburbaine (Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, aéroports)
  if (sunday) return "C";
  return h >= 7 && h < 19 ? "B" : "C";
}

export const PERIOD_TEXT: Record<Zone, string> = {
  PARIS: "Paris",
  SUBURB: "zone suburbaine (92, 93, 94, aéroports)",
  OUTSIDE: "au-delà de la zone suburbaine",
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Prix au compteur à partir des kilomètres parcourus dans chaque zone. */
export function meterEstimate(opts: {
  kmParis: number;
  kmOut: number;
  outZone: Zone;
  minutes: number;
  ymd: string;
  hhmm: string;
  passengers: number;
  booking: "NONE" | "IMMEDIATE" | "ADVANCE";
  t: Tariffs;
}): Estimate {
  const { kmParis, kmOut, outZone, minutes, ymd, hhmm, passengers, booking, t } = opts;
  const km = { A: t.kmA, B: t.kmB, C: t.kmC };
  const hour = { A: t.hourA, B: t.hourB, C: t.hourC };
  const lines: NonNullable<Estimate["lines"]> = [{ label: "Prise en charge", value: t.priseEnCharge }];
  let total = t.priseEnCharge;
  let slowCost = 0;
  const dayTraffic = (() => {
    const h = Number(hhmm.slice(0, 2));
    return h >= 7 && h < 20;
  })();

  const seg = (kms: number, zone: Zone) => {
    if (kms < 0.05) return;
    const p = tariffPeriod(ymd, hhmm, zone);
    const v = r2(kms * km[p]);
    total += v;
    lines.push({
      label: `${kms.toFixed(1).replace(".", ",")} km ${zone === "PARIS" ? "dans Paris" : zone === "SUBURB" ? "en banlieue (92, 93, 94, aéroports)" : "au-delà de la petite couronne"} – tarif ${p} (${km[p].toFixed(2).replace(".", ",")} €/km)`,
      value: v,
    });
    // Part du temps passé à faible vitesse (le compteur bascule alors sur le tarif horaire)
    const share = kms / Math.max(0.1, kmParis + kmOut);
    const slowRatio = zone === "PARIS" ? (dayTraffic ? 0.3 : 0.12) : dayTraffic ? 0.12 : 0.05;
    slowCost += ((minutes * share * slowRatio) / 60) * hour[p];
  };
  seg(kmParis, "PARIS");
  seg(kmOut, outZone);

  const extraN = Math.max(0, passengers - 4);
  if (extraN) {
    total += extraN * t.extraPassenger;
    lines.push({ label: `Supplément passager × ${extraN} (à partir du 5e)`, value: r2(extraN * t.extraPassenger) });
  }
  if (booking !== "NONE") {
    const fee = booking === "ADVANCE" ? t.bookingFeeAdvance : t.bookingFee;
    total += fee;
    lines.push({ label: booking === "ADVANCE" ? "Réservation à l'avance" : "Réservation immédiate", value: fee });
  }
  const low = Math.max(t.minimumFare, r2(total));
  const high = Math.max(t.minimumFare, r2(total + slowCost));
  lines.push({ label: "Ralentissements (compteur au tarif horaire)", value: null, note: `0 à ${Math.round(slowCost)} € selon la circulation` });
  const amount = Math.round((low + high) / 2);
  return {
    type: "COMPTEUR",
    amount,
    low: Math.floor(low),
    high: Math.ceil(high),
    label: "Estimation au compteur",
    detail: `Entre ${Math.floor(low)} € et ${Math.ceil(high)} € selon la circulation · ${(kmParis + kmOut).toFixed(1).replace(".", ",")} km, environ ${Math.round(minutes)} min.`,
    lines,
    km: r2(kmParis + kmOut),
    minutes: Math.round(minutes),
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
