import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLanding } from "@/lib/landing";
import { getArticle } from "@/lib/mag";
import { SITE, whatsappLink } from "@/lib/site";
import { eur } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { IconArrow, IconPhone, IconWhatsApp } from "@/components/icons";
import { BookingForm } from "@/components/site/BookingForm";
import { MagCard } from "@/components/site/MagCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getLanding((await params).slug);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/taxi/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [{ url: p.image }] },
  };
}

export default async function Landing({ params }: { params: Promise<{ slug: string }> }) {
  const p = getLanding((await params).slug);
  const s = await getSettings();
  if (!p || (p.pmrOnly && !s.features.pmrEnabled)) notFound();
  const t = s.tariffs as unknown as Record<string, number>;
  const fill = (str: string) => str.replace(/\{\{(\w+)\}\}/g, (_, k: string) => (k in t ? eur(t[k]) : _));
  const faq = p.faq.map(([q, r]) => [fill(q), fill(r)] as const);
  const related = p.related.map((r) => getLanding(r)).filter((x): x is NonNullable<typeof x> => !!x && (!x.pmrOnly || s.features.pmrEnabled));
  const article = p.magSlug ? getArticle(p.magSlug) : undefined;
  const url = `${SITE.url}/taxi/${p.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.h1,
      description: p.description,
      serviceType: "Taxi",
      areaServed: "Île-de-France",
      provider: { "@type": "TaxiService", name: SITE.name, telephone: "+33764326432", url: SITE.url },
      url,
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
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: p.menuLabel, item: url },
      ],
    },
  ];

  return (
    <>
      <header className="theme-dark relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <Image src={p.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav className="text-xs text-ink-400" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-gold-300">Accueil</Link> / <Link href="/services" className="hover:text-gold-300">Services</Link> / <span className="text-ink-300">{p.menuLabel}</span>
          </nav>
          <p className="kicker mt-6">{p.kicker}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">{p.h1}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ink-300">{fill(p.intro)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.phoneHref} className="btn-call"><IconPhone size={18} /> {SITE.phoneDisplay}</a>
            <a href="#reserver" className="btn-primary">Réserver en ligne</a>
            <a href={whatsappLink(`Bonjour Seven Taxi, je souhaite réserver : ${p.menuLabel}.`)} target="_blank" rel="noopener" className="btn !px-2 text-white underline decoration-gold-600 underline-offset-8 hover:text-gold-300">
              <IconWhatsApp size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section className="bg-cream py-14 sm:py-16">
        <ul className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {p.highlights.map(([h, d], i) => (
            <li key={h} className="in-view rounded-2xl bg-paper p-6 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="grid size-9 place-items-center rounded-full bg-ink-950 text-xs font-bold text-[#ead39a]">0{i + 1}</span>
              <h2 className="mt-4 font-bold text-white">{h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{fill(d)}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          {p.price && (
            <section className="mb-14">
              <h2 className="font-display text-2xl text-white sm:text-[1.7rem]">Tarifs</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-ink-700">
                <table className="w-full min-w-[480px] text-left text-sm">
                  {p.price.caption && <caption className="px-4 pt-3 text-left text-xs text-ink-400">{p.price.caption}</caption>}
                  <thead className="bg-ink-950 text-[#ead39a]">
                    <tr>{p.price.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {p.price.rows.map((r, i) => (
                      <tr key={i} className={i % 2 ? "bg-cream" : ""}>
                        {r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-semibold text-white" : "text-ink-300"}`}>{fill(c)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {p.price.note && <p className="mt-3 text-xs leading-relaxed text-ink-400">{fill(p.price.note)}</p>}
            </section>
          )}

          {p.sections.map((sec) => (
            <section key={sec.title} className="mb-12">
              <h2 className="font-display text-2xl text-white sm:text-[1.7rem]">{sec.title}</h2>
              {sec.paragraphs?.map((x, i) => <p key={i} className="mt-3 leading-relaxed text-ink-300">{fill(x)}</p>)}
              {sec.list && (
                <ul className="mt-4 space-y-2 text-ink-300">
                  {sec.list.map((li) => <li key={li} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-500" /><span>{fill(li)}</span></li>)}
                </ul>
              )}
            </section>
          ))}

          <section id="faq" className="mt-4">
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
        </div>
      </div>

      <section id="reserver" className="theme-dark scroll-mt-16 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="kicker">Réservation</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-white">Réservez votre course</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-300">Nous vous confirmons la course rapidement par téléphone ou WhatsApp.</p>
            <a href={SITE.phoneHref} className="mt-8 flex items-center gap-3 font-display text-3xl text-gold-400 hover:text-gold-300"><IconPhone size={22} /> {SITE.phoneDisplay}</a>
          </div>
          <div className="rounded-2xl p-1">
            <BookingForm tariffs={s.tariffs} pmrEnabled={s.features.pmrEnabled} onlinePayment={s.features.onlinePaymentEnabled} />
          </div>
        </div>
      </section>

      {(related.length > 0 || article) && (
        <section className="bg-cream py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="font-display text-3xl text-white">Voir aussi</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/taxi/${r.slug}`} className="group rounded-2xl bg-paper p-6 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]">
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-gold-600">{r.kicker}</p>
                  <p className="mt-3 font-display text-xl text-white group-hover:text-gold-400">{r.menuLabel}</p>
                  <IconArrow size={16} className="mt-4 text-gold-500 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
              {article && <MagCard a={article} />}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

