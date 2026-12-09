import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, MAG, type MagLink } from "@/lib/mag";
import { SITE } from "@/lib/site";
import { eur, fDateLong } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { IconPhone } from "@/components/icons";
import { MagCard } from "@/components/site/MagCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    keywords: a.keywords,
    alternates: { canonical: `/mag/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description, images: [{ url: a.image }], publishedTime: a.publishedAt },
  };
}

const anchor = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function ExtLink({ l }: { l: MagLink }) {
  return (
    <a href={l.href} {...(l.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })} className="font-semibold text-gold-400 underline decoration-gold-500/40 underline-offset-4 hover:decoration-gold-500">
      {l.label}
    </a>
  );
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const s = await getSettings();
  const t = s.tariffs as unknown as Record<string, number>;
  const fill = (str: string) => str.replace(/\{\{(\w+)\}\}/g, (_, k: string) => (k in t ? eur(t[k]) : _));

  const others = MAG.filter((x) => x.slug !== a.slug && (s.features.pmrEnabled || !x.slug.includes("pmr"))).slice(0, 3);
  const faq = a.faq.map(([q, r]) => [fill(q), fill(r)] as const);
  const url = `${SITE.url}/mag/${a.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      image: `${SITE.url}${a.image}`,
      datePublished: a.publishedAt,
      dateModified: a.publishedAt,
      inLanguage: "fr-FR",
      keywords: a.keywords.join(", "),
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png` } },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Le Mag", item: `${SITE.url}/mag` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
  ];

  return (
    <article>
      <header className="theme-dark relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-44">
        <Image src={a.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <nav className="text-xs font-bold uppercase tracking-[0.1em] text-gold-400" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-gold-300">Accueil</Link> / <Link href="/mag" className="hover:text-gold-300">Le Mag</Link> / {a.category}
          </nav>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] text-white sm:text-5xl">{a.title}</h1>
          <p className="mt-5 text-sm text-ink-300">Par Seven Taxi · {fDateLong(new Date(a.publishedAt))} · {a.readingMinutes} min de lecture</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 max-w-3xl">
          <p className="text-lg leading-relaxed text-white">{a.intro}</p>

          {/* L'essentiel */}
          <aside className="mt-8 rounded-2xl border border-gold-500/40 bg-paper p-6 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-600">L&apos;essentiel</p>
            <ul className="mt-3 space-y-2 text-[15px] text-ink-300">
              {a.essentials.map((e) => (
                <li key={e} className="flex gap-3"><span className="mt-0.5 text-gold-500">✓</span>{fill(e)}</li>
              ))}
            </ul>
          </aside>

          {/* Sommaire mobile */}
          <details className="mt-6 rounded-xl bg-cream p-5 lg:hidden">
            <summary className="cursor-pointer font-semibold text-white">Sommaire</summary>
            <ol className="mt-3 space-y-1.5 text-sm text-ink-300">
              {a.sections.map((sec) => <li key={sec.title}><a href={`#${anchor(sec.title)}`} className="hover:text-gold-400">{sec.title}</a></li>)}
              <li><a href="#faq" className="hover:text-gold-400">Questions fréquentes</a></li>
              <li><a href="#sources" className="hover:text-gold-400">Sources et liens utiles</a></li>
            </ol>
          </details>

          {a.sections.map((sec) => (
            <section key={sec.title} id={anchor(sec.title)} className="mt-12 scroll-mt-24">
              <h2 className="font-display text-2xl text-white sm:text-[1.7rem]">{sec.title}</h2>
              {sec.paragraphs?.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-ink-300">{fill(p)}</p>)}

              {sec.list && (
                sec.ordered ? (
                  <ol className="mt-4 space-y-2.5 text-ink-300">
                    {sec.list.map((li, i) => (
                      <li key={li} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink-950 text-xs font-bold text-[#ead39a]">{i + 1}</span><span>{fill(li)}</span></li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-4 space-y-2.5 text-ink-300">
                    {sec.list.map((li) => <li key={li} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-500" /><span>{fill(li)}</span></li>)}
                  </ul>
                )
              )}

              {sec.table && (
                <figure className="mt-5 overflow-x-auto rounded-xl border border-ink-700">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-ink-950 text-[#ead39a]">
                      <tr>{sec.table.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r, i) => (
                        <tr key={i} className="border-t border-ink-700 odd:bg-paper even:bg-cream">
                          {r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-semibold text-white" : "text-ink-300"}`}>{fill(c)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {sec.table.caption && <figcaption className="border-t border-ink-700 bg-paper px-4 py-2 text-xs text-ink-400">{sec.table.caption}</figcaption>}
                </figure>
              )}

              {sec.image && (
                <figure className="mt-6">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
                    <Image src={sec.image.src} alt={sec.image.alt} fill sizes="(min-width:1024px) 720px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-2 text-xs text-ink-400">{sec.image.caption}</figcaption>
                </figure>
              )}

              {sec.tips && (
                <div className="mt-5 rounded-xl border-l-4 border-gold-500 bg-cream p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-600">Bon à savoir</p>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-ink-300">
                    {sec.tips.map((tip) => <li key={tip}>{fill(tip)}</li>)}
                  </ul>
                </div>
              )}

              {sec.links && (
                <ul className="mt-4 space-y-1.5 text-[15px] text-ink-300">
                  {sec.links.map((l) => <li key={l.href + l.label}>→ <ExtLink l={l} />{l.note && <span className="text-ink-400"> — {l.note}</span>}</li>)}
                </ul>
              )}
            </section>
          ))}

          {/* FAQ */}
          <section id="faq" className="mt-14 scroll-mt-24">
            <h2 className="font-display text-2xl text-white sm:text-[1.7rem]">Questions fréquentes</h2>
            <div className="mt-4 divide-y divide-ink-700 border-y border-ink-700">
              {faq.map(([q, r]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-white">
                    {q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream text-gold-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 pr-10 leading-relaxed text-ink-300">{r}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Sources */}
          <section id="sources" className="mt-14 scroll-mt-24 rounded-2xl bg-cream p-6 sm:p-8">
            <h2 className="font-display text-xl text-white">Sources et liens utiles</h2>
            <p className="mt-2 text-sm text-ink-400">Horaires, tarifs et conditions évoluent : référez-vous toujours aux sites officiels ci-dessous avant de partir.</p>
            <ul className="mt-4 space-y-2 text-[15px] text-ink-300">
              {a.sources.map((l) => <li key={l.href + l.label}>→ <ExtLink l={l} />{l.note && <span className="text-ink-400"> — {l.note}</span>}</li>)}
            </ul>
            <p className="mt-4 text-xs text-ink-400">Les photos de cet article sont des images d&apos;illustration.</p>
          </section>

          <aside className="theme-gold mt-14 rounded-2xl p-7 sm:p-9">
            <p className="font-display text-2xl leading-snug">Besoin d&apos;un van 7 places pour ce trajet ?</p>
            <p className="mt-2 text-sm">Réservation 24h/24 par téléphone, WhatsApp ou en ligne.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.phoneHref} className="btn rounded-full bg-ink-950 text-[#ead39a] hover:bg-ink-800"><IconPhone size={16} /> {SITE.phoneDisplay}</a>
              <Link href="/#reserver" className="btn rounded-full border border-ink-950 text-ink-950 hover:bg-ink-950 hover:text-[#ead39a]">Réserver en ligne</Link>
            </div>
          </aside>
        </div>

        {/* Sommaire desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl bg-paper p-6 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-600">Sommaire</p>
            <ol className="mt-3 space-y-2 text-sm text-ink-300">
              {a.sections.map((sec) => <li key={sec.title}><a href={`#${anchor(sec.title)}`} className="hover:text-gold-400">{sec.title}</a></li>)}
              <li><a href="#faq" className="hover:text-gold-400">Questions fréquentes</a></li>
              <li><a href="#sources" className="hover:text-gold-400">Sources et liens utiles</a></li>
            </ol>
            <a href={SITE.phoneHref} className="btn mt-6 w-full rounded-full bg-ink-950 text-[#ead39a] hover:bg-ink-800"><IconPhone size={14} /> {SITE.phoneDisplay}</a>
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
