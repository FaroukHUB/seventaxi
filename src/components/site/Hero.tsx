"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { IconPhone, IconWhatsApp } from "../icons";

export function Hero({ pmrEnabled }: { pmrEnabled: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // Léger effet de profondeur au défilement
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const facts = [
    ["7", "passagers"],
    ["1+5", "fauteuil + passagers"],
    ["0", "émission"],
    ["24/7", "disponible"],
  ];

  const title: [string, boolean][] = [["Votre", false], ["taxi", false], ["van", false], ["7", true], ["places", true], ["à", false], ["Paris", false]];

  return (
    <>
    {/* Intro rejouée une seule fois par visite */}
    <script dangerouslySetInnerHTML={{ __html: "try{sessionStorage.getItem('st-intro')?document.documentElement.classList.add('intro-seen'):sessionStorage.setItem('st-intro','1')}catch(e){}" }} />
    <div className="curtain" aria-hidden>
      <span className="curtain-panel left" />
      <span className="curtain-panel right" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="" className="curtain-logo" />
    </div>
    <section ref={ref} className="hero-scene theme-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-label="Seven Taxi, van taxi 7 places à Paris">
      {/* Photo : le van dans une rue de Paris, la nuit */}
      <div className="hero-photo pointer-events-none absolute inset-x-0 top-[68px] -z-10 md:inset-auto md:right-0 md:top-1/2 md:w-[74%] md:-translate-y-1/2" aria-hidden>
        <div className="hero-photo-inner"><div className="van-arrive relative aspect-[16/10] overflow-hidden md:aspect-[16/9]">
          <Image
            src="/images/van-paris-nuit.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 74vw, 100vw"
            className="hero-img object-cover object-[30%_50%]"
          />
          {/* Appel de phares puis allumage */}
          <span className="wet-shimmer" />
          <span className="headlight" style={{ left: "39.8%", top: "48.6%" }} />
          <span className="headlight" style={{ left: "13.4%", top: "48%", width: "16%", ["--hd" as string]: "1.45s" }} />
          <span className="headlight headlight-soft" style={{ left: "32.8%", top: "69.9%", width: "12%" }} />
          <span className="light-sweep" />
        </div></div>
      </div>

      {/* Fondus vers le noir pour la lisibilité */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 from-40% via-ink-950/50 via-55% to-transparent md:bg-gradient-to-r md:from-ink-950 md:from-25% md:via-ink-950/30 md:via-55% md:to-transparent" aria-hidden />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-ink-950 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-ink-950 to-transparent md:block" aria-hidden />

      {/* Contenu */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-10 pt-[64vw] sm:px-8 sm:pt-[56vw] md:justify-center md:pb-36 md:pt-32">
        <div className="max-w-xl">
          <p className="flex flex-wrap items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-300">
            <span className="roof-sign rounded-md px-3 py-1.5 text-[13px] font-bold tracking-[0.16em]">Taxi libre</span>
            <span className="roof-sign ev-sign grid h-[34px] place-items-center rounded-md px-2.5" role="img" aria-label="Véhicule 100 % électrique">
              <svg viewBox="0 0 44 22" width="48" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 16v-4.5l3.5-1.2 5-5.3h11l5.5 5.3 3 .7V16" />
                <path d="M7.5 16h1M15.5 16h7M28.5 16h3.5" />
                <circle cx="12" cy="16.5" r="2.6" />
                <circle cx="25" cy="16.5" r="2.6" />
                <path d="M32 13h3.5" />
                <rect x="35.5" y="10" width="3.5" height="6" rx="0.8" />
                <path d="M39 11.6h2.5M39 14.4h2.5" />
              </svg>
            </span>
            <span className="reveal" style={{ ["--rd" as string]: "1.2s" }}>Paris · La Défense · aéroports</span>
          </p>

          <h1 className="mt-5 font-display text-[2.5rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.2rem]">
            {title.map(([w, gold], i) => (
              <span key={i} className={`word ${gold ? "text-gold-400" : ""}`} style={{ ["--wd" as string]: `${0.35 + i * 0.09}s` }}>{w}</span>
            )).flatMap((el, i) => (i ? [" ", el] : [el]))}
          </h1>
          <span className="gold-line mt-6 block h-[3px] w-24 rounded-full bg-gold-500" />

          <p className="reveal mt-6 max-w-lg text-[15px] leading-relaxed text-ink-300" style={{ ["--rd" as string]: "0.75s" }}>
            Transferts Roissy-CDG, Orly, Beauvais et gares, groupes, familles et entreprises :
            un seul véhicule pour tout le monde et toutes les valises. 24h/24, 7j/7.
          </p>

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ ["--rd" as string]: "1s" }}>
            <a href={SITE.phoneHref} className="btn-call !py-4">
              <IconPhone size={16} /> Appeler maintenant
            </a>
            <Link href="#reserver" className="btn-primary !py-4">Réserver en ligne</Link>
            <a href={whatsappLink("Bonjour Seven Taxi, je souhaite réserver le van.")} target="_blank" rel="noopener" className="btn !px-2 text-white underline decoration-gold-600 underline-offset-8 hover:text-gold-300">
              <IconWhatsApp size={16} /> WhatsApp
            </a>
          </div>
          {pmrEnabled && (
            <div className="reveal mt-6 max-w-xl border-l-2 border-gold-500 bg-ink-950/60 px-4 py-3 text-sm leading-relaxed text-ink-300 backdrop-blur-sm" style={{ ["--rd" as string]: "1.2s" }}>
              <p className="font-semibold text-white">Van accessible fauteuil roulant (TPMR)</p>
              <p className="mt-1">
                Rampe d&apos;accès arrière antidérapante, plancher surbaissé, ancrage homologué 4 points et ceinture dédiée.
                1 fauteuil roulant (manuel ou électrique) + 5 passagers, ou 7 passagers sans fauteuil.
                Gares, aéroports (Roissy-CDG, Orly) et rendez-vous médicaux à Paris.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bandeau de chiffres */}
      <div className="reveal relative border-t border-white/[0.08] bg-ink-950/70 backdrop-blur-sm md:absolute md:inset-x-0 md:bottom-0" style={{ ["--rd" as string]: "1.3s" }}>
        <dl className="mx-auto grid max-w-7xl grid-cols-4 divide-x divide-white/[0.08] px-0 sm:px-8">
          {facts.map(([v, l]) => (
            <div key={l} className="px-3 py-4 text-center sm:px-6 sm:py-6 md:text-left">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl text-gold-400 sm:text-4xl">{v}</dd>
              <dd className="mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-400 sm:text-[10px]">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    </>
  );
}
