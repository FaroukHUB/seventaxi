import "server-only";
import { db } from "./db";
import { parisParts } from "./format";
import type { Settings } from "./settings";

export type InvoiceLine = { label: string; qty: number; unitTTC: number };

/** Numérotation chronologique continue, sans trou, par type et par année (obligation légale). */
export async function nextInvoiceNumber(kind: "FACTURE" | "RECU") {
  const year = parisParts(new Date()).year;
  const prefix = `${kind === "FACTURE" ? "FA" : "RE"}-${year}-`;
  const last = await db.invoice.findFirst({
    where: { number: { startsWith: prefix } },
    orderBy: { number: "desc" },
    select: { number: true },
  });
  const n = last ? Number(last.number.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(4, "0")}`;
}

export function computeTotals(lines: InvoiceLine[], s: Settings["invoice"]) {
  const ttc = round(lines.reduce((a, l) => a + l.qty * l.unitTTC, 0));
  const rate = s.vatMode === "FRANCHISE" ? 0 : s.vatRate;
  const ht = round(ttc / (1 + rate / 100));
  return { totalTTC: ttc, totalHT: ht, totalVAT: round(ttc - ht), vatRate: rate };
}

export const round = (n: number) => Math.round(n * 100) / 100;
