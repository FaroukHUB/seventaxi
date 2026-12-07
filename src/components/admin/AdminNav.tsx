"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { Logo } from "../site/Logo";
import {
  IconCalendar, IconChart, IconHome, IconList, IconLogout, IconMail, IconReceipt, IconSettings, IconUsers, IconWallet,
} from "../icons";

const ITEMS = [
  { href: "/admin", label: "Tableau de bord", icon: IconHome, mobile: true },
  { href: "/admin/reservations", label: "Réservations", icon: IconList, mobile: true, badge: "pending" },
  { href: "/admin/planning", label: "Planning", icon: IconCalendar, mobile: true },
  { href: "/admin/factures", label: "Factures & reçus", icon: IconReceipt, mobile: true },
  { href: "/admin/clients", label: "Clients", icon: IconUsers },
  { href: "/admin/depenses", label: "Dépenses", icon: IconWallet },
  { href: "/admin/rapports", label: "Rapports & export", icon: IconChart },
  { href: "/admin/messages", label: "Messages", icon: IconMail, badge: "unread" },
  { href: "/admin/parametres", label: "Paramètres", icon: IconSettings },
] as const;

export function AdminNav({ pending, unread }: { pending: number; unread: number }) {
  const path = usePathname();
  const isActive = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  const badge = (k?: string) => (k === "pending" ? pending : k === "unread" ? unread : 0);

  return (
    <>
      {/* Barre latérale desktop */}
      <aside className="no-print fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-white/[0.07] bg-ink-950 lg:flex">
        <div className="px-5 py-6"><Link href="/admin"><Logo /></Link></div>
        <nav className="flex-1 space-y-0.5 px-3">
          {ITEMS.map((it) => {
            const n = badge("badge" in it ? it.badge : undefined);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={`flex items-center gap-3 border-l-2 px-3 py-2.5 text-sm transition-colors ${
                  isActive(it.href) ? "border-gold-500 bg-white/[0.04] text-white" : "border-transparent text-ink-400 hover:text-white"
                }`}
              >
                <it.icon size={18} className={isActive(it.href) ? "text-gold-400" : ""} />
                <span className="flex-1">{it.label}</span>
                {n > 0 && <span className="min-w-5 bg-gold-500 px-1.5 text-center text-[11px] font-bold text-ink-950">{n}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/[0.07] p-3">
          <Link href="/" target="_blank" className="block px-3 py-2 text-xs text-ink-400 hover:text-white">Voir le site ↗</Link>
          <form action={logout}>
            <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-ink-400 hover:text-white"><IconLogout size={16} /> Déconnexion</button>
          </form>
        </div>
      </aside>

      {/* En-tête + barre d'onglets mobile */}
      <header className="no-print sticky top-0 z-40 flex items-center justify-between border-b border-white/[0.07] bg-ink-950/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/admin"><Logo compact /></Link>
        <div className="flex items-center gap-1">
          <Link href="/admin/messages" className="relative p-2 text-ink-300" aria-label="Messages">
            <IconMail size={20} />
            {unread > 0 && <span className="absolute right-1 top-1 size-2 rounded-full bg-gold-500" />}
          </Link>
          <Link href="/admin/plus" className="p-2 text-xs font-semibold uppercase tracking-wider text-gold-300">Menu</Link>
        </div>
      </header>
      <nav className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-white/[0.08] bg-ink-950 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {ITEMS.filter((i) => "mobile" in i && i.mobile).map((it) => {
          const n = badge("badge" in it ? it.badge : undefined);
          return (
            <Link key={it.href} href={it.href} className={`relative flex flex-col items-center gap-1 py-2.5 text-[10px] ${isActive(it.href) ? "text-gold-400" : "text-ink-400"}`}>
              <it.icon size={20} />
              {it.label.split(" ")[0]}
              {n > 0 && <span className="absolute left-1/2 top-1 ml-2 min-w-4 bg-gold-500 px-1 text-center text-[10px] font-bold text-ink-950">{n}</span>}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
