"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { IconPhone, IconWhatsApp } from "../icons";

// Traînées lumineuses façon pose longue : phares blancs, feux rouges, reflets dorés
const TRAILS = [
  { top: "62%", w: "38vw", c: "rgba(255,248,230,.9)", d: "2.6s", delay: "0.2s", o: 0.6 },
  { top: "66%", w: "22vw", c: "rgba(255,70,60,.9)", d: "3.4s", delay: "1.1s", o: 0.55 },
  { top: "70%", w: "46vw", c: "rgba(216,180,103,.9)", d: "2.2s", delay: "0.6s", o: 0.45 },
  { top: "74%", w: "30vw", c: "rgba(255,248,230,.8)", d: "3s", delay: "1.8s", o: 0.4 },
  { top: "78%", w: "18vw", c: "rgba(255,80,60,.8)", d: "2.8s", delay: "0.9s", o: 0.45 },
  { top: "83%", w: "52vw", c: "rgba(216,180,103,.8)", d: "1.9s", delay: "2.3s", o: 0.3 },
];

export function Hero({ pmrEnabled }: { pmrEnabled: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // Profondeur : le van s'approche quand on fait défiler la page
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.9)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const facts = [
    ["7/8", "passagers"],
    ["8", "valises"],
    ["0", "émission"],
    ["24/7", "disponible"],
  ];

  return (
    <section ref={ref} className="hero-scene relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950" aria-label="Seven Taxi, van taxi 7/8 places">
      {/* Traînées lumineuses */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        {TRAILS.map((t, i) => (
          <span
            key={i}
            className="light-trail"
            style={{
              top: t.top, left: 0, width: t.w,
              background: `linear-gradient(90deg, transparent, ${t.c}, transparent)`,
              ["--d" as string]: t.d, ["--delay" as string]: t.delay, ["--o" as string]: t.o,
            }}
          />
        ))}
      </div>

      {/* Le van sort de l'obscurité, phares allumés */}
      <div className="pointer-events-none absolute inset-x-0 top-14 -z-10 flex justify-center md:left-auto md:right-[-8%] md:top-1/2 md:w-[66%] md:-translate-y-[42%]" aria-hidden>
        <div className="van-wrap relative w-[125%] max-w-none translate-x-[6%] md:w-full md:translate-x-0">
          <div className="beam left-[4%] top-[58%] h-[40%] w-[70%]" />
          <div className="relative aspect-[4/3]">
            <Image src="/images/van-avant.jpg" alt="" fill priority sizes="(min-width: 768px) 66vw, 125vw" className="van-img object-cover" />
            <span className="headlight" style={{ left: "38.5%", top: "46.5%" }} />
            <span className="headlight" style={{ left: "8.5%", top: "45%", width: "24%", animationDelay: "0.45s" }} />
            <span className="headlight" style={{ left: "29%", top: "65.5%", width: "14%", animationDelay: "0.6s" }} />
          </div>
        </div>
      </div>

      <div className="wet-road absolute inset-x-0 bottom-0 -z-10 h-[38%]" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 from-45% via-ink-950/60 via-60% to-transparent md:bg-gradient-to-r md:from-ink-950 md:from-0% md:via-ink-950/40 md:via-50%" aria-hidden />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink-950 to-transparent" aria-hidden />

      {/* Contenu */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-10 pt-[76vw] sm:px-8 sm:pt-[66vw] md:justify-center md:pb-36 md:pt-32">
        <div className="max-w-2xl">
          <p className="reveal libre-light flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-300" style={{ ["--rd" as string]: "2.2s" }}>
            <span className="libre-dot size-1.5 rounded-full bg-libre" />
            Taxi libre · Paris & Île-de-France
          </p>

          <h1 className="reveal mt-6 font-display text-[3.1rem] leading-[0.98] text-white sm:text-7xl lg:text-[5.6rem]" style={{ ["--rd" as string]: "1.5s" }}>
            Votre van taxi parisien, <em className="text-gold-400">7/8 places</em>
          </h1>

          <p className="reveal mt-6 max-w-lg text-[15px] leading-relaxed text-ink-300" style={{ ["--rd" as string]: "1.75s" }}>
            Transferts aéroports, gares, groupes et déplacements professionnels à Paris, Bezons,
            La Défense et en Île-de-France. Disponible 24h/24 et 7j/7.
          </p>

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ ["--rd" as string]: "1.95s" }}>
            <a href={SITE.phoneHref} className="btn-call !py-4">
              <IconPhone size={16} /> Appeler maintenant
            </a>
            <Link href="#reserver" className="btn-primary !py-4">Réserver en ligne</Link>
            <a href={whatsappLink("Bonjour Seven Taxi, je souhaite réserver le van.")} target="_blank" rel="noopener" className="btn !px-2 text-white underline decoration-gold-600 underline-offset-8 hover:text-gold-300">
              <IconWhatsApp size={16} /> WhatsApp
            </a>
          </div>
          {pmrEnabled && (
            <p className="reveal mt-5 text-xs text-ink-400" style={{ ["--rd" as string]: "2.2s" }}>
              Véhicule équipé d&apos;une rampe d&apos;accès fauteuil roulant (PMR).
            </p>
          )}
        </div>
      </div>

      {/* Bandeau de chiffres */}
      <div className="reveal relative border-t border-white/[0.08] bg-ink-950/70 backdrop-blur-sm md:absolute md:inset-x-0 md:bottom-0" style={{ ["--rd" as string]: "2.4s" }}>
        <dl className="mx-auto grid max-w-7xl grid-cols-4 divide-x divide-white/[0.08] px-0 sm:px-8">
          {facts.map(([v, l]) => (
            <div key={l} className="px-3 py-4 text-center sm:px-6 sm:py-6 md:text-left">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl text-gold-400 sm:text-4xl">{v}</dd>
              <dd className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-400 sm:text-[10px]">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
