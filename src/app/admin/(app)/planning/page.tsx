import Link from "next/link";
import { db } from "@/lib/db";
import { addDays, eur, fTime, parisDayStart, parisParts } from "@/lib/format";
import { estimatedDuration } from "@/lib/pricing";
import { PageTitle } from "@/components/admin/ui";

export const metadata = { title: "Planning" };

const START_H = 4;
const END_H = 24;
const PX = 44; // pixels par heure

export default async function Planning({ searchParams }: { searchParams: Promise<{ semaine?: string }> }) {
  const sp = await searchParams;
  const offset = Number(sp.semaine || 0);
  const today = parisDayStart(0);
  const monday = addDays(today, -parisParts(today).weekday + offset * 7);
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const end = addDays(monday, 7);
  const rows = await db.booking.findMany({
    where: { date: { gte: monday, lt: end }, status: { not: "ANNULEE" } },
    orderBy: { date: "asc" },
  });
  const todayKey = parisParts(today).ymd;
  const fmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", timeZone: "Europe/Paris" });
  const range = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" });
  const weekCA = rows.reduce((a, b) => a + (b.price ?? b.estimate ?? 0), 0);
  const color: Record<string, string> = {
    NOUVELLE: "border-amber-400 bg-amber-400/10",
    CONFIRMEE: "border-gold-500 bg-gold-500/10",
    EN_COURS: "border-violet-400 bg-violet-400/10",
    TERMINEE: "border-emerald-400/60 bg-emerald-400/5",
  };

  return (
    <>
      <PageTitle title="Planning" sub={`Semaine du ${range.format(monday)} · ${rows.length} course(s) · ~${eur(weekCA)}`}>
        <Link href={`/admin/planning?semaine=${offset - 1}`} className="btn-sm">← Préc.</Link>
        <Link href="/admin/planning" className="btn-sm">Cette semaine</Link>
        <Link href={`/admin/planning?semaine=${offset + 1}`} className="btn-sm">Suiv. →</Link>
      </PageTitle>

      {/* Vue liste mobile */}
      <div className="space-y-6 lg:hidden">
        {days.map((d) => {
          const key = parisParts(d).ymd;
          const list = rows.filter((r) => parisParts(r.date).ymd === key);
          return (
            <div key={key}>
              <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.18em] ${key === todayKey ? "text-gold-400" : "text-ink-400"}`}>{fmt.format(d)}</p>
              {list.length === 0 ? <p className="text-sm text-ink-600">—</p> : list.map((b) => (
                <Link key={b.id} href={`/admin/reservations/${b.id}`} className={`mb-2 block border-l-2 px-3 py-2 ${color[b.status]}`}>
                  <span className="text-sm text-white">{fTime(b.date)} · {b.name}</span>
                  <span className="block truncate text-xs text-ink-300">{b.pickup} → {b.dropoff}</span>
                </Link>
              ))}
            </div>
          );
        })}
      </div>

      {/* Grille semaine desktop */}
      <div className="card hidden overflow-x-auto lg:block">
        <div className="grid min-w-[900px]" style={{ gridTemplateColumns: "52px repeat(7, 1fr)" }}>
          <div />
          {days.map((d) => {
            const key = parisParts(d).ymd;
            return (
              <div key={key} className={`border-b border-l border-white/[0.06] px-2 py-3 text-center text-xs font-semibold uppercase tracking-wider ${key === todayKey ? "text-gold-400" : "text-ink-300"}`}>
                {fmt.format(d)}
              </div>
            );
          })}
          <div className="relative" style={{ height: (END_H - START_H) * PX }}>
            {Array.from({ length: END_H - START_H }, (_, i) => (
              <span key={i} className="absolute right-2 text-[10px] text-ink-400" style={{ top: i * PX - 6 }}>{String(START_H + i).padStart(2, "0")}h</span>
            ))}
          </div>
          {days.map((d) => {
            const key = parisParts(d).ymd;
            const list = rows.filter((r) => parisParts(r.date).ymd === key);
            return (
              <div key={key} className="relative border-l border-white/[0.06]" style={{ height: (END_H - START_H) * PX, backgroundImage: `repeating-linear-gradient(to bottom, rgba(255,255,255,.04) 0 1px, transparent 1px ${PX}px)` }}>
                {list.map((b) => {
                  const pp = parisParts(b.date);
                  const h = Math.max(START_H, pp.hour + pp.minute / 60);
                  const dur = estimatedDuration(b.pickup, b.dropoff);
                  return (
                    <Link
                      key={b.id}
                      href={`/admin/reservations/${b.id}`}
                      className={`absolute inset-x-1 overflow-hidden border-l-2 px-1.5 py-1 text-[11px] leading-tight hover:z-10 hover:ring-1 hover:ring-white/30 ${color[b.status]}`}
                      style={{ top: (h - START_H) * PX, height: Math.max(26, (dur / 60) * PX) }}
                      title={`${b.name} — ${b.pickup} → ${b.dropoff}`}
                    >
                      <span className="font-semibold text-white">{fTime(b.date)}</span> <span className="text-ink-300">{b.name}</span>
                      <span className="block truncate text-ink-400">{b.dropoff}</span>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-400">Les blocs indiquent la durée estimée de la course. Les courses entre 0 h et 4 h apparaissent en haut de la grille.</p>
    </>
  );
}
