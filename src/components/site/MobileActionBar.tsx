import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import { IconPhone, IconWhatsApp } from "../icons";

/** Barre d'actions fixe en bas d'écran sur mobile : appel en un geste. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-700/50 bg-ink-950 pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-[1.5fr_1fr_1fr] divide-x divide-white/10">
        <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 bg-gold-500 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-950" aria-label={`Appeler le ${SITE.phoneDisplay}`}>
          <IconPhone size={17} /> Appeler
        </a>
        <a
          href={whatsappLink("Bonjour Seven Taxi, je souhaite réserver un van.")}
          className="flex items-center justify-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
          target="_blank"
          rel="noopener"
        >
          <IconWhatsApp size={17} /> WhatsApp
        </a>
        <Link href="/#reserver" className="flex items-center justify-center py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-300">
          Réserver
        </Link>
      </div>
    </div>
  );
}

/** Bouton d'appel fixe sur desktop. */
export function FloatingCall() {
  return (
    <a
      href={SITE.phoneHref}
      className="group fixed bottom-6 right-6 z-50 hidden items-center gap-4 border border-gold-600 bg-ink-950 py-3 pl-4 pr-5 transition-colors hover:bg-gold-500 md:flex"
      aria-label={`Appel rapide ${SITE.phoneDisplay}`}
    >
      <IconPhone size={20} className="text-gold-400 group-hover:text-ink-950" />
      <span className="leading-tight">
        <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-ink-400 group-hover:text-ink-950/70">Appel direct 24/7</span>
        <span className="text-[15px] font-semibold tracking-wide text-white group-hover:text-ink-950">{SITE.phoneDisplay}</span>
      </span>
    </a>
  );
}
