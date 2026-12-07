import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const [pending, latest] = await Promise.all([
    db.booking.count({ where: { status: "NOUVELLE" } }),
    db.booking.findFirst({ where: { status: "NOUVELLE" }, orderBy: { createdAt: "desc" }, select: { name: true, pickup: true } }),
  ]);
  return NextResponse.json({ pending, latest: latest ? `${latest.name} · ${latest.pickup}` : null });
}
