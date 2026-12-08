import Link from "next/link";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { LANDING } from "@/lib/landing";
import type { Settings } from "@/lib/settings";
import { Logo } from "./Logo";

export function Footer({ company }: { company: Settings["company"] }) {
  return (
    <footer className="theme-dark border-t border-gold-700/40 bg-ink-950 pb-24 pt-16 md:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] pb-12 md:flex-row md:items-end">
          <div>
            <Logo variant="full" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-400">
              Taxi en van 7 places. Aéroports, gares, groupes, hôtels et entreprises à Paris,
              Bezons, La Défense et en Île-de-France. Jour et nuit.
            </p>
          </div>
          <a href={SITE.phoneHref} className="group">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-400">Réservation 24/7</span>
            <span className="mt-1 block font-display text-4xl text-gold-400 transition-colors group-hover:text-gold-300 sm:text-5xl">{SITE.phoneDisplay}</span>
          </a>
        </div>
        <div className="grid gap-8 pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <ul className="space-y-2">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-ink-300 hover:text-gold-300">{n.label}</Link></li>
            ))}
          </ul>
          <ul className="space-y-2 text-ink-300">
            {LANDING.map((p) => (
              <li key={p.slug}><Link href={`/taxi/${p.slug}`} className="hover:text-gold-300">{p.menuLabel}</Link></li>
            ))}
          </ul>
          <ul className="space-y-2 text-ink-300">
            <li><Link href="/mentions-legales" className="hover:text-gold-300">Mentions légales</Link></li>
            <li><Link href="/cgv" className="hover:text-gold-300">Conditions générales de vente</Link></li>
            <li><Link href="/confidentialite" className="hover:text-gold-300">Confidentialité (RGPD)</Link></li>
          </ul>
          <ul className="space-y-2 text-ink-300">
            <li><a href={whatsappLink()} target="_blank" rel="noopener" className="hover:text-gold-300">WhatsApp</a></li>
            <li><a href={`mailto:${company.email}`} className="hover:text-gold-300">{company.email}</a></li>
            {company.siret && <li className="text-ink-400">SIRET {company.siret}</li>}
          </ul>
        </div>
        <p className="mt-12 text-xs text-ink-400">
          © {new Date().getFullYear()} {company.tradeName}. Tarifs réglementés par la Préfecture de Police de Paris.
        </p>
      </div>
    </footer>
  );
}
