"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { IconMenu, IconPhone, IconX } from "../icons";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/[0.07] bg-ink-950/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Seven Taxi – accueil">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {NAV.slice(1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`relative py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-gold-300 ${
                path === n.href ? "text-gold-400" : "text-ink-300"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={SITE.phoneHref} className="hidden items-center gap-2.5 text-[15px] font-semibold tracking-wide text-white transition-colors hover:text-gold-300 sm:flex">
            <IconPhone size={16} className="text-gold-400" /> {SITE.phoneDisplay}
          </a>
          <Link href="/#reserver" className="btn-primary hidden !px-5 !py-2.5 md:inline-flex">
            Réserver
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center text-gold-300 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <IconX size={24} /> : <IconMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="px-5 pb-8 pt-2 lg:hidden" aria-label="Menu mobile">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} className="flex items-baseline gap-4 border-b border-white/[0.07] py-4">
              <span className="text-[10px] font-semibold text-gold-600">0{i + 1}</span>
              <span className="font-display text-2xl text-white">{n.label}</span>
            </Link>
          ))}
          <a href={SITE.phoneHref} className="btn-call mt-6 w-full">
            <IconPhone size={16} /> Appeler le {SITE.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
