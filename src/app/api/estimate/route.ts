import { NextResponse } from "next/server";
import { z } from "zod";
import { getSettings } from "@/lib/settings";
import { bookingKind, estimateTrip } from "@/lib/trip";
import { parisToDate } from "@/lib/format";

const schema = z.object({
  pickup: z.string().trim().min(3).max(200),
  dropoff: z.string().trim().min(3).max(200),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  passengers: z.coerce.number().int().min(1).max(7).default(1),
  booking: z.enum(["NONE", "IMMEDIATE", "ADVANCE", "AUTO"]).default("AUTO"),
});

const hits = new Map<string, number[]>();

export async function GET(req: Request) {
  const q = Object.fromEntries(new URL(req.url).searchParams);
  return handle(req, q);
}

export async function POST(req: Request) {
  return handle(req, await req.json().catch(() => ({})));
}

async function handle(req: Request, body: unknown) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 30) return NextResponse.json({ error: "Trop de demandes" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  const d = parsed.data;
  const s = await getSettings();
  const booking = d.booking === "AUTO" ? bookingKind(parisToDate(d.date, d.time)) : d.booking;
  const est = await estimateTrip({ ...d, booking, tariffs: s.tariffs });
  return NextResponse.json(est);
}
