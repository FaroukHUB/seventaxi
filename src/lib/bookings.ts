import "server-only";
import { db } from "./db";
import { parisParts } from "./format";

export async function nextBookingRef() {
  const p = parisParts(new Date());
  const prefix = `ST${String(p.year).slice(2)}${String(p.month).padStart(2, "0")}`;
  const last = await db.booking.findFirst({
    where: { ref: { startsWith: prefix } },
    orderBy: { ref: "desc" },
    select: { ref: true },
  });
  const n = last ? Number(last.ref.slice(prefix.length + 1)) + 1 : 1;
  return `${prefix}-${String(n).padStart(3, "0")}`;
}

export function normalizePhone(p: string) {
  let d = p.replace(/[^\d+]/g, "");
  if (d.startsWith("00")) d = "+" + d.slice(2);
  if (/^0\d{9}$/.test(d)) d = "+33" + d.slice(1);
  return d;
}

/** Retrouve un client existant (téléphone puis e-mail) ou le crée. */
export async function findOrCreateCustomer(input: {
  name: string; phone: string; email?: string | null; company?: string | null; type?: string;
}) {
  const phone = normalizePhone(input.phone);
  const existing =
    (await db.customer.findFirst({ where: { phone } })) ??
    (input.email ? await db.customer.findFirst({ where: { email: input.email } }) : null);
  if (existing) {
    if (!existing.email && input.email)
      await db.customer.update({ where: { id: existing.id }, data: { email: input.email } });
    return existing;
  }
  return db.customer.create({
    data: {
      name: input.name,
      phone,
      email: input.email || null,
      company: input.company || null,
      type: input.type || (input.company ? "HOTEL" : "PARTICULIER"),
    },
  });
}

/** E-mail d'alerte optionnel via Resend (si RESEND_API_KEY + NOTIFY_EMAIL). */
export async function notify(subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || "Seven Taxi <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
      }),
    });
  } catch (e) {
    console.error("Notification e-mail échouée", e);
  }
}
