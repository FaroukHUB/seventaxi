import { db } from "./db";

export type Settings = {
  company: {
    legalName: string;
    tradeName: string;
    address: string;
    siret: string;
    vatNumber: string;
    licence: string; // n° d'autorisation de stationnement / carte pro
    email: string;
    phone: string;
    iban: string;
  };
  invoice: {
    vatMode: "TVA" | "FRANCHISE"; // franchise = TVA non applicable, art. 293 B du CGI
    vatRate: number; // 10 % pour le transport de voyageurs
    paymentTermsDays: number;
    footer: string;
  };
  tariffs: {
    cdgRiveDroite: number;
    cdgRiveGauche: number;
    orlyRiveDroite: number;
    orlyRiveGauche: number;
    extraPassenger: number; // supplément à partir du 5e passager
    minimumFare: number;
    bookingFee: number; // supplément réservation immédiate
    bookingFeeAdvance: number; // supplément réservation à l'avance
    priseEnCharge: number;
    kmA: number; kmB: number; kmC: number; // prix au km
    hourA: number; hourB: number; hourC: number; // prix horaire (attente / circulation lente)
  };
  features: {
    pmrEnabled: boolean;
    onlinePaymentEnabled: boolean;
    acceptingBookings: boolean;
  };
  goals: {
    monthlyRevenue: number;
  };
};

export const DEFAULT_SETTINGS: Settings = {
  company: {
    legalName: "Seven Taxi – Entrepreneur individuel (EI)",
    tradeName: "Seven Taxi",
    address: "13 rue de Maldegem, 95120 Ermont, France",
    siret: "484 037 585 00011",
    vatNumber: "",
    licence: "",
    email: "contact@seventaxi.fr",
    phone: "07 64 32 64 32",
    iban: "",
  },
  invoice: {
    vatMode: "TVA",
    vatRate: 10,
    paymentTermsDays: 30,
    footer: "Merci d'avoir voyagé avec Seven Taxi.",
  },
  // Valeurs indicatives — à mettre à jour selon l'arrêté préfectoral en vigueur
  tariffs: {
    cdgRiveDroite: 56,
    cdgRiveGauche: 65,
    orlyRiveDroite: 44,
    orlyRiveGauche: 36,
    extraPassenger: 5.5,
    minimumFare: 8,
    bookingFee: 4,
    bookingFeeAdvance: 7,
    priseEnCharge: 3,
    kmA: 1.3, kmB: 1.66, kmC: 1.76,
    hourA: 39.55, hourB: 52.56, hourC: 43.15,
  },
  features: {
    pmrEnabled: true,
    onlinePaymentEnabled: true,
    acceptingBookings: true,
  },
  goals: {
    monthlyRevenue: 8000,
  },
};

function merge<T extends Record<string, unknown>>(base: T, over: unknown): T {
  if (!over || typeof over !== "object") return base;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
    const b = (base as Record<string, unknown>)[k];
    out[k] =
      b && typeof b === "object" && !Array.isArray(b) && v && typeof v === "object"
        ? merge(b as Record<string, unknown>, v)
        : v ?? b;
  }
  return out as T;
}

export async function getSettings(): Promise<Settings> {
  try {
    const row = await db.setting.findUnique({ where: { key: "settings" } });
    return merge(DEFAULT_SETTINGS, row ? JSON.parse(row.value) : null);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(s: Settings) {
  await db.setting.upsert({
    where: { key: "settings" },
    create: { key: "settings", value: JSON.stringify(s) },
    update: { value: JSON.stringify(s) },
  });
}
