const TZ = "Europe/Paris";

export const eur = (n: number | null | undefined) =>
  n == null
    ? "—"
    : new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

export const eur0 = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

export const fDate = (d: Date | string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: TZ }).format(new Date(d));

export const fDateLong = (d: Date | string) =>
  new Intl.DateTimeFormat("fr-FR", {
    weekday: "long", day: "numeric", month: "long", timeZone: TZ,
  }).format(new Date(d));

export const fTime = (d: Date | string) =>
  new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(
    new Date(d),
  );

export const fDateTime = (d: Date | string) =>
  new Intl.DateTimeFormat("fr-FR", {
    weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
    timeZone: TZ,
  }).format(new Date(d));

/** Parse "YYYY-MM-DD" + "HH:MM" exprimés à l'heure de Paris → Date UTC. */
export function parisToDate(date: string, time: string) {
  const guess = new Date(`${date}T${time}:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, hour12: false, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit",
  }).formatToParts(guess);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asParis = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"));
  return new Date(guess.getTime() - (asParis - guess.getTime()));
}

/** Composantes de date à l'heure de Paris. */
export function parisParts(d: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, hour12: false, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", weekday: "short",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  return {
    year: Number(get("year")), month: Number(get("month")), day: Number(get("day")),
    hour: Number(get("hour")) % 24, minute: Number(get("minute")), weekday: wd, // 0 = lundi
    ymd: `${get("year")}-${get("month")}-${get("day")}`,
    hm: `${get("hour").padStart(2, "0").replace("24", "00")}:${get("minute")}`,
  };
}

/** Début du jour (heure de Paris) décalé de `offset` jours. */
export function parisDayStart(offset = 0, from = new Date()) {
  const start = parisToDate(parisParts(from).ymd, "00:00");
  return offset === 0 ? start : addDays(start, offset);
}

/** Ajoute n jours calendaires à un début de journée (gère les changements d'heure). */
export function addDays(dayStart: Date, n: number) {
  return parisToDate(
    parisParts(new Date(dayStart.getTime() + n * 86400000 + 12 * 3600000)).ymd,
    "00:00",
  );
}

/** Premier jour du mois (heure de Paris), décalé de `offset` mois. */
export function parisMonthStart(offset = 0, from = new Date()) {
  const p = parisParts(from);
  const m = p.month - 1 + offset;
  const y = p.year + Math.floor(m / 12);
  const mm = ((m % 12) + 12) % 12;
  return parisToDate(`${y}-${String(mm + 1).padStart(2, "0")}-01`, "00:00");
}

export const STATUS: Record<string, { label: string; cls: string }> = {
  NOUVELLE: { label: "Nouvelle", cls: "bg-amber-400/15 text-amber-300 ring-amber-400/30" },
  CONFIRMEE: { label: "Confirmée", cls: "bg-sky-400/15 text-sky-300 ring-sky-400/30" },
  EN_COURS: { label: "En cours", cls: "bg-violet-400/15 text-violet-300 ring-violet-400/30" },
  TERMINEE: { label: "Terminée", cls: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30" },
  ANNULEE: { label: "Annulée", cls: "bg-zinc-400/10 text-zinc-400 ring-zinc-400/20" },
};

export const PAY_STATUS: Record<string, { label: string; cls: string }> = {
  NON_PAYE: { label: "Non payé", cls: "bg-rose-400/10 text-rose-300 ring-rose-400/25" },
  LIEN_ENVOYE: { label: "Lien envoyé", cls: "bg-amber-400/10 text-amber-300 ring-amber-400/25" },
  PAYE: { label: "Payé", cls: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/25" },
};

export const SOURCES: Record<string, string> = {
  SITE: "Site web",
  HOTEL: "Hôtel / partenaire",
  TELEPHONE: "Téléphone",
  WHATSAPP: "WhatsApp",
  AUTRE: "Autre",
};

export const PAY_METHODS: Record<string, string> = {
  CB: "Carte bancaire",
  ESPECES: "Espèces",
  EN_LIGNE: "Paiement en ligne",
  VIREMENT: "Virement",
};

export const EXPENSE_CATS: Record<string, string> = {
  HYDROGENE: "Recharge électrique",
  ENTRETIEN: "Entretien / réparation",
  ASSURANCE: "Assurance",
  PEAGE_PARKING: "Péage / parking",
  LAVAGE: "Lavage",
  LICENCE: "Licence / centrale / location",
  TELEPHONE: "Téléphone / logiciels",
  AUTRE: "Autre",
};

export const CUSTOMER_TYPES: Record<string, string> = {
  PARTICULIER: "Particulier",
  HOTEL: "Hôtel",
  ENTREPRISE: "Entreprise",
};
