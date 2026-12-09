import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { db } from "./db";

const COOKIE = "st_session";

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET manquant ou trop court (32 caractères min).");
  return new TextEncoder().encode(s);
}

const PWD_KEY = "admin_password_hash";

/** Mot de passe choisi depuis l'admin (prioritaire sur la configuration du serveur). */
async function storedHash() {
  const row = await db.setting.findUnique({ where: { key: PWD_KEY } });
  return row?.value || null;
}

/** Empreinte du mot de passe actuel : change à chaque nouveau mot de passe, ce qui déconnecte les autres appareils. */
async function passwordVersion() {
  const h = (await storedHash()) || process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD || "";
  return createHash("sha256").update(h).digest("hex").slice(0, 16);
}

export async function setAdminPassword(password: string) {
  const hash = await bcrypt.hash(password, 12);
  await db.setting.upsert({ where: { key: PWD_KEY }, update: { value: hash }, create: { key: PWD_KEY, value: hash } });
}

const RESET_KEY = "admin_password_reset";
const sha = (v: string) => createHash("sha256").update(v).digest("hex");

export const adminEmail = () => (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

/** Crée un lien de réinitialisation valable 1 heure (un seul actif à la fois). */
export async function createResetToken() {
  const token = randomBytes(32).toString("hex");
  const value = JSON.stringify({ h: sha(token), exp: Date.now() + 60 * 60_000 });
  await db.setting.upsert({ where: { key: RESET_KEY }, update: { value }, create: { key: RESET_KEY, value } });
  return token;
}

export async function checkResetToken(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) return false;
  const row = await db.setting.findUnique({ where: { key: RESET_KEY } });
  if (!row) return false;
  try {
    const { h, exp } = JSON.parse(row.value) as { h: string; exp: number };
    if (Date.now() > exp) return false;
    return timingSafeEqual(Buffer.from(h), Buffer.from(sha(token)));
  } catch {
    return false;
  }
}

export async function clearResetToken() {
  await db.setting.deleteMany({ where: { key: RESET_KEY } });
}

export async function checkCredentials(email: string, password: string) {
  const expectedEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!expectedEmail || email.trim().toLowerCase() !== expectedEmail) return false;
  const stored = await storedHash();
  if (stored) return bcrypt.compare(password, stored);
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) return bcrypt.compare(password, hash);
  const plain = process.env.ADMIN_PASSWORD;
  return !!plain && plain === password;
}

export async function createSession(email: string) {
  const token = await new SignJWT({ email, pv: await passwordVersion() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.pv !== (await passwordVersion())) return null;
    return payload as { email: string };
  } catch {
    return null;
  }
}

/** À appeler en tête de chaque page / action admin. */
export async function requireAdmin() {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  return s;
}
