import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { notify } from "@/lib/bookings";

const schema = z.object({
  kind: z.enum(["CONTACT", "PARTENAIRE"]).default("CONTACT"),
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(30).optional(),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(2).max(3000),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  const p = schema.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ error: "Invalide" }, { status: 400 });
  const { website, ...d } = p.data;
  if (website) return NextResponse.json({ ok: true });
  await db.contactMessage.create({ data: d });
  await notify(`✉️ ${d.kind === "PARTENAIRE" ? "Demande partenaire" : "Message"} de ${d.name}`, `${d.company || ""}\n${d.phone || ""} ${d.email}\n\n${d.message}`);
  return NextResponse.json({ ok: true });
}
