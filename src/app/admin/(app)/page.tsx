import Link from "next/link";
import { getDashboard } from "@/lib/analytics";
import { getSettings } from "@/lib/settings";
import { eur, eur0, fDateLong, fTime, parisParts } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import { DemandHeatmap, RevenueChart } from "@/components/admin/charts";
import { Empty, Kpi, Section, StatusBadge } from "@/components/admin/ui";
import { IconAlert, IconNav, IconPhone, IconPlane, IconPlus, IconSpark, IconWhatsApp } from "@/components/icons";
import { BookingQuickActions } from "@/components/admin/BookingQuickActions";

export const metadata = { title: "Tableau de bord" };

const pct = (a: number, b: number) => (b > 0 ? (a / b - 1) * 100 : null);

export default async function Dashboard() {
  const [d, s] = await Promise.all([getDashboard(), getSettings()]);
  const k = d.kpi;
  const goalPct = s.goals.monthlyRevenue ? Math.min(100, (k.caMonth / s.goals.monthlyRevenue) * 100) : 0;
  const hour = parisParts(new Date()).hour;
  const hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
  const todayKey = parisParts(new Date()).ymd;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm capitalize text-ink-400">{fDateLong(new Date())}</p>
          <h1 className="font-display text-4xl text-white">{hello}</h1>
        </div>
        <Link href="/admin/reservations/nouvelle" className="btn-call !py-2.5"><IconPlus size={16} /> Nouvelle course</Link>
      </div>

      {/* Alertes */}
      {d.alerts.length > 0 && (
        <div className="grid gap-2 md:grid-cols-2">
          {d.alerts.slice(0, 6).map((a, i) => (
            <Link
              key={i}
              href={a.href || "#"}
              className={`flex items-start gap-3 border-l-2 bg-ink-900 px-4 py-3 transition-colors hover:bg-ink-850 ${
                a.level === "critical" ? "border-rose-400" : a.level === "warning" ? "border-amber-400" : "border-sky-400"
              }`}
            >
              <IconAlert size={18} className={a.level === "critical" ? "text-rose-300" : a.level === "warning" ? "text-amber-300" : "text-sky-300"} />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-white">{a.title}</span>
                <span className="block truncate text-xs text-ink-400">{a.detail}</span>
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="CA du mois" value={eur0(k.caMonth)} delta={pct(k.caMonth, k.caPrevSame)} hint="vs même période" href="/admin/rapports" />
        <Kpi label="Aujourd'hui" value={eur0(k.caToday)} hint={`${d.upcoming.filter((b) => parisParts(b.date).ymd === todayKey).length} course(s) prévue(s)`} />
        <Kpi label="Courses du mois" value={String(k.ridesMonth)} delta={pct(k.ridesMonth, k.ridesPrevSame)} hint={`panier ${eur0(k.avgTicket)}`} />
        <Kpi label="Résultat du mois" value={eur0(k.netMonth)} hint={`dépenses ${eur0(k.expMonth)}`} href="/admin/depenses" />
        <Kpi label="À traiter" value={String(k.pendingCount)} hint="demandes nouvelles" href="/admin/reservations?statut=NOUVELLE" />
        <Kpi label="À encaisser" value={eur0(k.unpaidAmount)} hint="courses + factures" href="/admin/factures?statut=EMISE" />
        <Kpi label="Projection fin de mois" value={eur0(k.projection)} delta={pct(k.projection, k.caPrevMonth)} hint="vs mois dernier" />
        <Kpi label="Clients" value={String(k.customersCount)} hint={`${Math.round(k.conv * 100)} % demandes honorées`} href="/admin/clients" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        {/* Prochaines courses */}
        <Section title="Prochaines courses · 48 h" action={<Link href="/admin/planning" className="text-xs text-gold-400 hover:text-gold-300">Planning →</Link>}>
          {d.upcoming.length === 0 ? (
            <Empty>Aucune course prévue dans les 48 h.</Empty>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {d.upcoming.map((b) => {
                const isToday = parisParts(b.date).ymd === todayKey;
                return (
                  <li key={b.id} className="grid grid-cols-[88px_1fr] gap-4 px-5 py-4 sm:grid-cols-[88px_1fr_auto]">
                    <div>
                      <p className="font-display text-2xl leading-none text-white">{fTime(b.date)}</p>
                      <p className={`mt-1 text-[10px] uppercase tracking-wider ${isToday ? "text-gold-400" : "text-ink-400"}`}>{isToday ? "Aujourd'hui" : "Demain"}</p>
                    </div>
                    <Link href={`/admin/reservations/${b.id}`} className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
                        {b.name} <StatusBadge status={b.status} />
                        {b.priority && <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-400">Prioritaire</span>}
                      </p>
                      <p className="mt-1 truncate text-sm text-ink-300">{b.pickup} → {b.dropoff}</p>
                      <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-ink-400">
                        <span>{b.passengers} pax · {b.luggage} bag.</span>
                        {b.flightNumber && <span className="flex items-center gap-1"><IconPlane size={12} /> {b.flightNumber}</span>}
                        {b.hotelName && <span>{b.hotelName}{b.roomNumber ? ` · ch. ${b.roomNumber}` : ""}</span>}
                        <span>{b.price ? eur(b.price) : b.estimate ? `~${eur(b.estimate)}` : "prix à fixer"}</span>
                        {b.nameBoard && <span>Pancarte</span>}{b.pmr && <span>PMR</span>}{b.childSeat && <span>Siège enfant</span>}
                      </p>
                    </Link>
                    <div className="col-span-2 flex gap-1.5 sm:col-span-1 sm:flex-col">
                      <a href={`tel:${b.phone}`} className="btn-sm" aria-label="Appeler"><IconPhone size={14} /></a>
                      <a href={whatsappLink(`Bonjour ${b.name}, c'est Seven Taxi. `, b.phone.replace("+", ""))} target="_blank" rel="noopener" className="btn-sm" aria-label="WhatsApp"><IconWhatsApp size={14} /></a>
                      <a href={`https://waze.com/ul?q=${encodeURIComponent(b.pickup)}&navigate=yes`} target="_blank" rel="noopener" className="btn-sm" aria-label="Itinéraire Waze"><IconNav size={14} /></a>
                      <BookingQuickActions id={b.id} status={b.status} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Section>

        {/* Conseils automatiques */}
        <Section title="Analyse automatique">
          {d.insights.length === 0 ? (
            <Empty>Les conseils apparaîtront après quelques courses.</Empty>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {d.insights.map((i) => (
                <li key={i.title} className="flex gap-3 px-5 py-4">
                  <IconSpark size={16} className="mt-0.5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-sm font-medium text-white">{i.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-400">{i.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-white/[0.07] px-5 py-4">
            <div className="flex justify-between text-xs text-ink-400">
              <span>Objectif mensuel</span>
              <span>{eur0(k.caMonth)} / {eur0(s.goals.monthlyRevenue)}</span>
            </div>
            <div className="mt-2 h-1.5 bg-white/[0.06]"><div className="h-full bg-gold-500" style={{ width: `${goalPct}%` }} /></div>
          </div>
        </Section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Section title="Chiffre d'affaires · 12 mois">
          <div className="p-5"><RevenueChart months={d.months} goal={s.goals.monthlyRevenue} /></div>
        </Section>
        <Section title="Quand vos clients réservent">
          <div className="p-5"><DemandHeatmap heat={d.heat} slots={d.slots} /></div>
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="CA par destination · 12 mois">
          {d.byDest.length === 0 ? <Empty>Pas encore de données.</Empty> : (
            <table className="w-full text-sm">
              <tbody>
                {d.byDest.map(([name, v]) => {
                  const total = d.byDest.reduce((a, [, x]) => a + x.ca, 0) || 1;
                  return (
                    <tr key={name} className="border-b border-white/[0.05] last:border-0">
                      <td className="px-5 py-2.5 text-ink-300">{name}</td>
                      <td className="w-1/3 px-2"><div className="h-1.5 bg-white/[0.05]"><div className="h-full bg-gold-500" style={{ width: `${(v.ca / total) * 100}%` }} /></div></td>
                      <td className="px-2 text-right text-ink-400">{v.n}</td>
                      <td className="px-5 py-2.5 text-right font-medium text-white">{eur0(v.ca)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Section>
        <Section title="Origine des courses · 12 mois">
          {d.bySource.length === 0 ? <Empty>Pas encore de données.</Empty> : (
            <table className="w-full text-sm">
              <tbody>
                {d.bySource.map(([src, v]) => {
                  const total = d.bySource.reduce((a, [, x]) => a + x.n, 0) || 1;
                  const labels: Record<string, string> = { SITE: "Site web", HOTEL: "Hôtels / partenaires", TELEPHONE: "Téléphone", WHATSAPP: "WhatsApp", AUTRE: "Autre" };
                  return (
                    <tr key={src} className="border-b border-white/[0.05] last:border-0">
                      <td className="px-5 py-2.5 text-ink-300">{labels[src] ?? src}</td>
                      <td className="w-1/3 px-2"><div className="h-1.5 bg-white/[0.05]"><div className="h-full bg-gold-500" style={{ width: `${(v.n / total) * 100}%` }} /></div></td>
                      <td className="px-2 text-right text-ink-400">{Math.round((v.n / total) * 100)} %</td>
                      <td className="px-5 py-2.5 text-right font-medium text-white">{eur0(v.ca)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Section>
      </div>
    </div>
  );
}
