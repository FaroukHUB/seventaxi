import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, MAG } from "@/lib/mag";
import { SITE } from "@/lib/site";
import { fDateLong } from "@/lib/format";
import { IconPhone } from "@/components/icons";
import { MagCard } from "@/components/site/MagCard";

export function generateStaticParams() {
  return MAG.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    keywords: a.keywords,
    alternates: { canonical: `/mag/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description, images: [{ url: a.image }] },
  };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = MAG.filter((x) => x.slug !== a.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    image: `${SITE.url}${a.image}`,
    datePublished: a.publishedAt,
    inLanguage: "fr-FR",
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png` } },
    mainEntityOfPage: `${SITE.url}/mag/${a.slug}`,
  };

  return (
    <article>
      <header className="theme-dark relative isolate overflow-hidden pb-14 pt-32 sm:pt-40">
        <Image src={a.image} alt={a.imageAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" />
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link href="/mag" className="text-xs font-bold uppercase tracking-[0.1em] text-gold-400 hover:text-gold-300">← Le Mag · {a.category}</Link>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] text-white sm:text-5xl">{a.title}</h1>
          <p className="mt-5 text-sm text-ink-300">{fDateLong(new Date(a.publishedAt))} · {a.readingMinutes} min de lecture</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-lg leading-relaxed text-white">{a.intro}</p>
        {a.sections.map((sec) => (
          <section key={sec.title} className="mt-10">
            <h2 className="font-display text-2xl text-white">{sec.title}</h2>
            {sec.paragraphs.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-ink-300">{p}</p>)}
            {sec.tips && (
              <ul className="mt-4 space-y-2 rounded-xl border-l-4 border-gold-500 bg-cream p-5 text-[15px] text-ink-300">
                {sec.tips.map((t) => <li key={t} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />{t}</li>)}
              </ul>
            )}
          </section>
        ))}

        <aside className="theme-gold mt-14 rounded-2xl p-7 sm:p-9">
          <p className="font-display text-2xl leading-snug">Besoin d&apos;un van 7/8 places pour ce trajet ?</p>
          <p className="mt-2 text-sm">Réservation 24h/24 par téléphone, WhatsApp ou en ligne.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.phoneHref} className="btn rounded-full bg-ink-950 text-[#ead39a] hover:bg-ink-800"><IconPhone size={16} /> {SITE.phoneDisplay}</a>
            <Link href="/#reserver" className="btn rounded-full border border-ink-950 text-ink-950 hover:bg-ink-950 hover:text-[#ead39a]">Réserver en ligne</Link>
          </div>
        </aside>
      </div>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl text-white">À lire aussi</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => <MagCard key={o.slug} a={o} />)}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
