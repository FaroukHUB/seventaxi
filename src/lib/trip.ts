import "server-only";
import { detectAirport, estimateFare, forfait, meterEstimate, RIVE_GAUCHE_CP, type Estimate, type Zone } from "./pricing";
import type { Settings } from "./settings";

type Place = { lon: number; lat: number; label: string; postcode: string; airport: "CDG" | "ORLY" | "BEAUVAIS" | null };

/** Lieux fréquents, placés directement (le géocodeur d'adresses ne connaît pas les lieux). */
const POI: [RegExp, Omit<Place, "airport">][] = [
  [/(cdg|roissy|charles[\s-]*de[\s-]*gaulle)/i, { lon: 2.5479, lat: 49.0097, label: "Aéroport Roissy-Charles de Gaulle", postcode: "95700" }],
  [/orly/i, { lon: 2.3652, lat: 48.7262, label: "Aéroport d'Orly", postcode: "94390" }],
  [/beauvais|till[ée]/i, { lon: 2.1128, lat: 49.4547, label: "Aéroport de Beauvais-Tillé", postcode: "60000" }],
  [/gare du nord/i, { lon: 2.3553, lat: 48.8809, label: "Gare du Nord", postcode: "75010" }],
  [/gare de l'?est/i, { lon: 2.3592, lat: 48.8768, label: "Gare de l'Est", postcode: "75010" }],
  [/gare de lyon/i, { lon: 2.3744, lat: 48.8443, label: "Gare de Lyon", postcode: "75012" }],
  [/montparnasse/i, { lon: 2.3209, lat: 48.8414, label: "Gare Montparnasse", postcode: "75015" }],
  [/saint[\s-]*lazare/i, { lon: 2.3254, lat: 48.8763, label: "Gare Saint-Lazare", postcode: "75008" }],
  [/austerlitz/i, { lon: 2.3653, lat: 48.842, label: "Gare d'Austerlitz", postcode: "75013" }],
  [/gare de bercy/i, { lon: 2.3829, lat: 48.839, label: "Gare de Bercy", postcode: "75012" }],
  [/disney/i, { lon: 2.7758, lat: 48.8722, label: "Disneyland Paris", postcode: "77700" }],
  [/ch[aâ]teau de versailles/i, { lon: 2.1204, lat: 48.8049, label: "Château de Versailles", postcode: "78000" }],
  [/^la d[ée]fense$/i, { lon: 2.238, lat: 48.8919, label: "La Défense", postcode: "92400" }],
  [/tour eiffel/i, { lon: 2.2945, lat: 48.8584, label: "Tour Eiffel", postcode: "75007" }],
];

const cache = new Map<string, { at: number; v: unknown }>();
async function cached<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 6 * 3600_000) return hit.v as T;
  const v = await fn();
  if (v) cache.set(key, { at: Date.now(), v });
  if (cache.size > 500) cache.delete(cache.keys().next().value!);
  return v;
}

export async function geocode(q: string): Promise<Place | null> {
  const text = q.trim();
  if (text.length < 3) return null;
  for (const [re, p] of POI) if (re.test(text)) return { ...p, airport: detectAirport(p.label) };
  return cached(`g:${text.toLowerCase()}`, async () => {
    try {
      const r = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(text)}&limit=1`, { signal: AbortSignal.timeout(5000) });
      if (!r.ok) return null;
      const j = (await r.json()) as { features?: { geometry: { coordinates: [number, number] }; properties: { label: string; postcode?: string } }[] };
      const f = j.features?.[0];
      if (!f) return null;
      return { lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1], label: f.properties.label, postcode: f.properties.postcode || "", airport: null };
    } catch {
      return null;
    }
  });
}

function haversine(a: [number, number], b: [number, number]) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b[1] - a[1]) * rad, dLon = (b[0] - a[0]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

type Route = { km: number; minutes: number; coords: [number, number][] };

async function route(a: Place, b: Place): Promise<Route> {
  const key = `r:${a.lon.toFixed(4)},${a.lat.toFixed(4)}>${b.lon.toFixed(4)},${b.lat.toFixed(4)}`;
  const res = await cached(key, async () => {
    try {
      const url =
        `https://data.geopf.fr/navigation/itineraire?resource=bdtopo-osrm&profile=car&optimization=fastest` +
        `&start=${a.lon},${a.lat}&end=${b.lon},${b.lat}&geometryFormat=geojson&getSteps=false&distanceUnit=kilometer&timeUnit=minute`;
      const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!r.ok) return null;
      const j = (await r.json()) as { distance: number; duration: number; geometry?: { coordinates: [number, number][] } };
      if (!Number.isFinite(j.distance)) return null;
      return { km: j.distance, minutes: j.duration, coords: j.geometry?.coordinates || [[a.lon, a.lat], [b.lon, b.lat]] } as Route;
    } catch {
      return null;
    }
  });
  if (res) return res;
  // Repli : distance à vol d'oiseau majorée
  const km = haversine([a.lon, a.lat], [b.lon, b.lat]) * 1.35;
  return { km, minutes: (km / 28) * 60, coords: [[a.lon, a.lat], [b.lon, b.lat]] };
}

/** Limite administrative de Paris (simplifiée, bois de Boulogne et de Vincennes compris). */
const PARIS: [number, number][] = [
  [2.2242, 48.8535], [2.2318, 48.869], [2.2555, 48.8775], [2.2800, 48.8785], [2.2925, 48.8856], [2.3200, 48.9010],
  [2.3440, 48.9020], [2.3700, 48.9015], [2.3900, 48.9005], [2.3990, 48.8890], [2.4100, 48.8780], [2.4130, 48.8650],
  [2.4150, 48.8480], [2.4380, 48.8450], [2.4700, 48.8380], [2.4660, 48.8230], [2.4200, 48.8240], [2.4005, 48.8290],
  [2.3900, 48.8250], [2.3640, 48.8160], [2.3440, 48.8160], [2.3255, 48.8225], [2.3010, 48.8270], [2.2790, 48.8330],
  [2.2570, 48.8380], [2.2420, 48.8470],
];
function inParis([x, y]: [number, number]) {
  let inside = false;
  for (let i = 0, j = PARIS.length - 1; i < PARIS.length; j = i++) {
    const [xi, yi] = PARIS[i], [xj, yj] = PARIS[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const SUBURB_DEPTS = ["75", "92", "93", "94"];
const placeZone = (p: Place): Zone =>
  p.postcode.startsWith("75") ? "PARIS" : p.airport === "CDG" || p.airport === "ORLY" || SUBURB_DEPTS.includes(p.postcode.slice(0, 2)) ? "SUBURB" : "OUTSIDE";

/** Estimation complète d'une course : forfait aéroport si applicable, sinon compteur sur l'itinéraire réel. */
export async function estimateTrip(opts: {
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: number;
  booking: "NONE" | "IMMEDIATE" | "ADVANCE";
  tariffs: Settings["tariffs"];
}): Promise<Estimate & { from?: string; to?: string }> {
  const { pickup, dropoff, date, time, passengers, booking, tariffs } = opts;
  const [a, b] = await Promise.all([geocode(pickup), geocode(dropoff)]);
  if (!a || !b) return estimateFare(pickup, dropoff, passengers, tariffs);

  // Forfait aéroport ↔ Paris intra-muros
  const air = a.airport ?? b.airport;
  const other = a.airport ? b : a;
  if ((air === "CDG" || air === "ORLY") && !(a.airport && b.airport) && other.postcode.startsWith("75")) {
    const rive = RIVE_GAUCHE_CP.includes(other.postcode) ? "RG" : "RD";
    return { ...forfait(air, rive, passengers, tariffs), from: a.label, to: b.label };
  }

  const r = await route(a, b);
  let kmParis = 0, kmAll = 0;
  for (let i = 1; i < r.coords.length; i++) {
    const d = haversine(r.coords[i - 1], r.coords[i]);
    kmAll += d;
    const mid: [number, number] = [(r.coords[i - 1][0] + r.coords[i][0]) / 2, (r.coords[i - 1][1] + r.coords[i][1]) / 2];
    if (inParis(mid)) kmParis += d;
  }
  const ratio = kmAll > 0 ? kmParis / kmAll : 0;
  const zA = placeZone(a), zB = placeZone(b);
  const outZone: Zone = zA === "OUTSIDE" || zB === "OUTSIDE" ? "OUTSIDE" : "SUBURB";
  const est = meterEstimate({
    kmParis: r.km * ratio,
    kmOut: r.km * (1 - ratio),
    outZone,
    minutes: r.minutes,
    ymd: date,
    hhmm: time,
    passengers,
    booking,
    t: tariffs,
  });
  return { ...est, from: a.label, to: b.label };
}

/** Réservation immédiate si la prise en charge est dans moins d'une heure, sinon à l'avance. */
export function bookingKind(pickupAt: Date): "IMMEDIATE" | "ADVANCE" {
  return pickupAt.getTime() - Date.now() < 60 * 60_000 ? "IMMEDIATE" : "ADVANCE";
}
