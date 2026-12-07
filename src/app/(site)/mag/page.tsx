import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MagCard } from "@/components/site/MagCard";
import { PageHeader } from "@/components/site/PageHeader";
import { MAG } from "@/lib/mag";
import { getSettings } from "@/lib/settings";
import { IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Le Mag – Que faire à Paris, aéroports, excursions",
  description:
    "Idées de sorties à Paris le week-end, conseils pour les aéroports Roissy-CDG et Orly, excursions à Disneyland et Versailles : le magazine de Seven Taxi, taxi van 7/8 places.",
  alternates: { canonical: "/mag" },
};
export const dynamic = "force-dynamic";

export default async function MagIndex() {
  const s = await getSettings();
  const articles = MAG.filter((a) => s.features.pmrEnabled || !a.slug.includes("pmr"));
  const [first, ...rest] = articles;
  return (
    <>
      <PageHeader kicker="Le Mag" title="Paris, mode d'emploi" text="Que faire à Paris ce week-end, rejoindre les aéroports en groupe, visiter Versailles ou Disneyland : nos guides pratiques pour profiter de Paris et de l'Île-de-France." />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Link href={`/mag/${first.slug}`} className="group grid overflow-hidden rounded-2xl bg-paper shadow-[0_1px_0_rgba(0,0,0,.04),0_12px_40px_-20px_rgba(60,40,10,.35)] md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto">
            <Image src={first.image} alt={first.imageAlt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-gold-600">{first.category} · {first.readingMinutes} min</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">{first.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-300">{first.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-400">Lire l&apos;article <IconArrow size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </div>
        </Link>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => <MagCard key={a.slug} a={a} />)}
        </div>
      </section>
    </>
  );
}
