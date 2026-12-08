import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { BookingForm } from "@/components/site/BookingForm";
import { getSettings } from "@/lib/settings";
import { eur } from "@/lib/format";
import { SITE } from "@/lib/site";
import { IconArrow, IconPhone } from "@/components/icons";
import { MagCard } from "@/components/site/MagCard";
import { MAG } from "@/lib/mag";

export const dynamic = "force-dynamic";

export default async function Home() {
  const s = await getSettings();
  const pmr = s.features.pmrEnabled;

  const atouts = [
    ["Grande capacité", "Jusqu'à 7 passagers avec leurs bagages. Groupes, familles, collègues : tout le monde voyage ensemble."],
    ["Zéro émission", "Peugeot e-Expert 100 % électrique, silencieux, spacieux et climatisé. Aucune émission à l'échappement."],
    ["Paiement libre", "En ligne lors de la réservation, ou à bord : carte bancaire, sans contact, Apple Pay, espèces."],
    ["Voies réservées", "Couloirs de bus et voies taxis : nous contournons les bouchons d'Île-de-France."],
    ...(pmr ? [["Accessible PMR", "Van TPMR : rampe arrière, plancher surbaissé, ancrage homologué 4 points. 1 fauteuil roulant + 5 accompagnants."]] : []),
  ];

  const services = [
    ["Taxi aéroport Roissy-CDG", "Forfait officiel Paris ↔ Roissy-Charles de Gaulle, bagages inclus. Suivi du vol, pancarte nominative sur demande.", "/taxi/taxi-aeroport-roissy-cdg"],
    ["Taxi aéroport Orly", "Forfait officiel Paris ↔ Orly, rive droite ou rive gauche. Tout le groupe et les valises dans un seul van.", "/taxi/taxi-aeroport-orly"],
    ["Taxi aéroport Beauvais", "Transfert vers Beauvais-Tillé depuis Paris et le Val-d'Oise, prix sur devis à la réservation.", "/taxi/taxi-aeroport-beauvais"],
    ["Taxi gares parisiennes", "Gare du Nord, de l'Est, de Lyon, Montparnasse, Saint-Lazare, Austerlitz, Bercy : suivi du train.", "/taxi/taxi-gares-paris"],
    ...(pmr ? [["Taxi PMR fauteuil roulant", "Van TPMR : rampe arrière, ancrage homologué 4 points. 1 fauteuil (manuel ou électrique) + 5 accompagnants.", "/taxi/taxi-pmr-fauteuil-roulant"]] : []),
    ["Taxi Disneyland Paris", "Famille, poussettes et valises : un seul van de Paris, des aéroports ou des gares jusqu'aux parcs et hôtels.", "/taxi/taxi-disneyland-paris"],
    ["Taxi Versailles", "Château et jardins de Versailles depuis Paris, en aller simple ou aller-retour, sur devis.", "/taxi/taxi-versailles"],
    ["Taxi La Défense & Bezons", "Bureaux, hôtels et sièges sociaux de La Défense, Bezons, Ermont, Argenteuil et le Val-d'Oise.", "/taxi/taxi-la-defense-bezons"],
    ["Entreprises & hôtels", "Séminaires, délégations, clients d'hôtels : réservation prioritaire et facture détaillée.", "/taxi/taxi-entreprises-hotels"],
  ];
  const twoCabs = 2 * s.tariffs.cdgRiveDroite;
  const oneVan = s.tariffs.cdgRiveDroite + 3 * s.tariffs.extraPassenger;

  const zones: [string, string[]][] = [
    ["Paris & aéroports", ["Paris (tous arrondissements)", "Roissy-CDG", "Orly", "Beauvais", "Gare du Nord", "Gare de Lyon", "Gare Montparnasse", "Gare de l'Est", "Gare Saint-Lazare"]],
    ["Hauts-de-Seine", ["La Défense", "Courbevoie", "Puteaux", "Nanterre", "Colombes", "Rueil-Malmaison", "Neuilly-sur-Seine"]],
    ["Val-d'Oise & Yvelines", ["Bezons", "Argenteuil", "Ermont", "Sartrouville", "Houilles", "Cormeilles-en-Parisis", "Eaubonne"]],
  ];

  const zoneLinks: Record<string, string> = {
    "Roissy-CDG": "/taxi/taxi-aeroport-roissy-cdg",
    Orly: "/taxi/taxi-aeroport-orly",
    Beauvais: "/taxi/taxi-aeroport-beauvais",
    "Gare du Nord": "/taxi/taxi-gares-paris",
    "Gare de Lyon": "/taxi/taxi-gares-paris",
    "Gare Montparnasse": "/taxi/taxi-gares-paris",
    "Gare de l'Est": "/taxi/taxi-gares-paris",
    "Gare Saint-Lazare": "/taxi/taxi-gares-paris",
    "La Défense": "/taxi/taxi-la-defense-bezons",
    Bezons: "/taxi/taxi-la-defense-bezons",
  };

  const faq: [string, string][] = [
    ["Combien de passagers peut-on transporter ?", "Le van accueille jusqu'à 7 passagers assis (hors chauffeur), ou 1 passager en fauteuil roulant + 5 accompagnants. Indiquez le nombre de personnes et de bagages lors de la réservation."],
    ["Quel est le prix d'un taxi vers Roissy-CDG ou Orly ?", `Les trajets entre Paris et les aéroports sont des forfaits officiels : ${eur(s.tariffs.cdgRiveDroite)} entre Roissy-CDG et Paris rive droite, ${eur(s.tariffs.cdgRiveGauche)} rive gauche, ${eur(s.tariffs.orlyRiveGauche)} entre Orly et Paris rive gauche, ${eur(s.tariffs.orlyRiveDroite)} rive droite. Supplément de ${eur(s.tariffs.extraPassenger)} par passager à partir du 5e.`],
    ["Comment payer la course ?", s.features.onlinePaymentEnabled ? "En ligne au moment de la réservation, ou à bord : carte bancaire, sans contact, Apple Pay ou espèces." : "À bord : carte bancaire, sans contact, Apple Pay ou espèces."],
    ["Que se passe-t-il si mon vol ou mon train a du retard ?", "Nous suivons votre vol ou votre train : l'heure de prise en charge s'adapte aux retards. Sur demande, nous vous attendons dans le hall avec une pancarte à votre nom."],
    ["Peut-on réserver à l'avance ?", "Oui, en ligne, par téléphone au " + SITE.phoneDisplay + " ou par WhatsApp. La réservation est confirmée par téléphone ou message."],
    ["Recevrai-je une facture ?", "Oui, une facture détaillée peut être envoyée par e-mail, pratique pour les notes de frais des entreprises et des hôtels."],
    ...(pmr ? [["Le van est-il accessible en fauteuil roulant ?", "Oui. C'est un van TPMR : rampe d'accès arrière antidérapante, plancher surbaissé, ancrage homologué 4 points et ceinture dédiée. Il accueille 1 passager en fauteuil roulant (manuel ou électrique) + jusqu'à 5 accompagnants. Précisez-le lors de la réservation."] as [string, string]] : []),
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
  };
  const mag = MAG.filter((a) => pmr || !a.slug.includes("pmr")).slice(0, 3);

  return (
    <>
      <Hero pmrEnabled={pmr} />

      {/* Atouts — crème */}
      <section className="bg-cream" aria-labelledby="atouts">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="in-view max-w-2xl">
            <p className="kicker">Pourquoi Seven Taxi</p>
            <h2 id="atouts" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">
              Un seul véhicule, <span className="text-gold-400">tout le groupe</span>.
            </h2>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {atouts.map(([t, d], i) => (
              <li key={t} className="in-view rounded-2xl bg-paper p-7 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="grid size-10 place-items-center rounded-full bg-ink-950 text-sm font-bold text-[#ead39a]">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-400">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Réservation — blanc */}
      <section id="reserver" className="bg-paper scroll-mt-16 py-20 sm:py-24" aria-labelledby="titre-resa">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="in-view">
            <p className="kicker">Réservation</p>
            <h2 id="titre-resa" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Réservez votre taxi van</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Indiquez votre trajet : nous vous confirmons la course rapidement par téléphone ou WhatsApp.
              Pour les aéroports, le forfait officiel s&apos;affiche automatiquement.
            </p>
            <dl className="mt-10 space-y-6 border-l-2 border-gold-500 pl-6 text-sm">
              {[
                ["Suivi de votre vol ou train", "L'heure de prise en charge suit les retards."],
                ["Pancarte nominative", "Accueil dans le hall d'arrivée, sur demande."],
                ["Facture détaillée", "Envoyée par e-mail, idéale pour les notes de frais."],
              ].map(([t, d]) => (
                <div key={t}>
                  <dt className="font-semibold text-white">{t}</dt>
                  <dd className="mt-1 text-ink-400">{d}</dd>
                </div>
              ))}
            </dl>
            <a href={SITE.phoneHref} className="group mt-12 block">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-400">Course immédiate</span>
              <span className="mt-1 flex items-center gap-3 font-display text-4xl text-gold-400 group-hover:text-gold-600">
                <IconPhone size={26} /> {SITE.phoneDisplay}
              </span>
            </a>
          </div>
          <div className="in-view theme-dark rounded-2xl p-1 shadow-[0_30px_80px_-30px_rgba(0,0,0,.55)]">
            <BookingForm tariffs={s.tariffs} pmrEnabled={pmr} onlinePayment={s.features.onlinePaymentEnabled} />
          </div>
        </div>
      </section>

      {/* Services — noir */}
      <section className="theme-dark py-20 sm:py-24" aria-labelledby="titre-services">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Nos services</p>
              <h2 id="titre-services" className="mt-5 font-display text-4xl text-white sm:text-5xl">Un van, toutes vos courses</h2>
            </div>
            <Link href="/services" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-gold-400 hover:text-gold-300">
              Tous les services <IconArrow size={14} />
            </Link>
          </div>
          <ul className="mt-12 border-b border-white/[0.09]">
            {services.map(([t, d, href], i) => (
              <li key={t} className="in-view">
                <Link href={href} className="group grid items-baseline gap-2 border-t border-white/[0.09] py-8 transition-colors hover:bg-ink-900 sm:grid-cols-[80px_1fr_1.4fr_40px] sm:gap-8 sm:px-4">
                  <span className="text-xs font-semibold tracking-[0.1em] text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-2xl text-white transition-colors group-hover:text-gold-300 sm:text-3xl">{t}</h3>
                  <p className="text-sm leading-relaxed text-ink-400">{d}</p>
                  <IconArrow size={18} className="hidden text-gold-500 transition-transform group-hover:translate-x-1 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comment ça marche — blanc */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="titre-etapes">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="in-view max-w-2xl">
            <p className="kicker">Comment ça marche</p>
            <h2 id="titre-etapes" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Réserver en 3 étapes</h2>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Vous réservez", `En ligne, par téléphone au ${SITE.phoneDisplay} ou sur WhatsApp. Indiquez le trajet, la date, le nombre de passagers et de bagages, et vos besoins (fauteuil roulant, siège enfant, pancarte).`],
              ["Nous confirmons", "Nous vous confirmons la course et le prix par téléphone ou message. Pour un vol ou un train, l'heure de prise en charge suit les retards."],
              ["Vous voyagez ensemble", "Le van vous attend à l'adresse ou dans le hall d'arrivée. Paiement à bord (carte, sans contact, espèces) ou en ligne, facture sur demande."],
            ].map(([t, d], i) => (
              <li key={t} className="in-view relative rounded-2xl border border-ink-700 p-7" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="font-display text-6xl leading-none text-gold-500/40">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-white">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-400">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Véhicule — crème */}
      <section className="bg-cream" aria-labelledby="titre-vehicule">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
          <div className="in-view relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,.5)]">
            <Image src="/images/van-seine-nuit.jpg" alt="Van Peugeot e-Expert électrique noir de Seven Taxi sur les quais de Seine la nuit" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="in-view">
            <p className="kicker">Le véhicule</p>
            <h2 id="titre-vehicule" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Peugeot e-Expert <span className="text-gold-400">électrique</span></h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Un van noir aux vitres teintées, pensé pour la discrétion et le confort. Propulsion électrique
              100 % électrique : aucun bruit, aucune odeur, aucune émission à l&apos;échappement.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-y-3 text-sm text-ink-300">
              {["Climatisation multizone", "Vitres teintées", "Portes latérales coulissantes", "Plancher surbaissé", "Espace bagages", pmr ? "Rampe TPMR" : "Siège enfant"].map((e) => (
                <li key={e} className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-gold-500" />{e}</li>
              ))}
            </ul>
            <Link href="/vehicule" className="btn mt-10 rounded-full bg-ink-950 text-[#ead39a] hover:bg-ink-700">Découvrir le van <IconArrow size={14} /></Link>
          </div>
        </div>
      </section>

      {/* TPMR — noir */}
      {pmr && (
        <section className="theme-dark py-20 sm:py-24" aria-labelledby="titre-tpmr">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div className="in-view">
              <p className="kicker">Taxi PMR · TPMR</p>
              <h2 id="titre-tpmr" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Voyager <span className="text-gold-400">dans son fauteuil roulant</span></h2>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
                Notre van est spécialement aménagé pour le Transport de Personnes à Mobilité Réduite. Grâce au plancher surbaissé et à la rampe
                d&apos;accès antidérapante, l&apos;embarquement en fauteuil roulant, manuel ou électrique, se fait directement par l&apos;arrière, en douceur.
              </p>
              <dl className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  ["Sécurité", "Ancrage homologué 4 points et ceinture de sécurité dédiée."],
                  ["Configuration PMR", "1 passager en fauteuil roulant + jusqu'à 5 accompagnants."],
                  ["Configuration groupe", "Jusqu'à 7 passagers assis, rampe rabattue en plancher plat."],
                  ["Pour quels trajets", "Rendez-vous médicaux, gares, aéroports Roissy-CDG et Orly, sorties."],
                ].map(([t, d]) => (
                  <div key={t} className="border-l-2 border-gold-500 pl-4">
                    <dt className="font-semibold text-white">{t}</dt>
                    <dd className="mt-1 text-sm text-ink-400">{d}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/taxi/taxi-pmr-fauteuil-roulant" className="btn-primary mt-10 inline-flex">Le taxi PMR en détail <IconArrow size={14} /></Link>
            </div>
            <div className="in-view relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/van-rampe-pmr.jpg" alt="Rampe d'accès arrière du van TPMR Seven Taxi pour fauteuil roulant" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>
      )}

      {/* 1 van au lieu de 2 taxis — blanc */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="titre-compare">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="in-view max-w-3xl">
            <p className="kicker">Groupes & familles</p>
            <h2 id="titre-compare" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">1 van au lieu de 2 taxis</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Un taxi classique transporte 4 passagers. À 7, il faut deux voitures, deux courses et un groupe séparé.
              Exemple pour Roissy-CDG ↔ Paris rive droite au forfait officiel :
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="in-view rounded-2xl border border-ink-700 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink-400">2 taxis classiques · 7 passagers</p>
              <p className="mt-3 font-display text-5xl text-ink-300">{eur(twoCabs)}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink-400">
                <li>2 forfaits de {eur(s.tariffs.cdgRiveDroite)}</li>
                <li>Groupe séparé, deux arrivées</li>
                <li>Coffres limités pour les valises</li>
              </ul>
            </div>
            <div className="in-view theme-dark rounded-2xl p-7">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-gold-400">1 taxi van Seven Taxi · 7 passagers</p>
              <p className="mt-3 font-display text-5xl text-gold-400">{eur(oneVan)}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink-300">
                <li>1 forfait de {eur(s.tariffs.cdgRiveDroite)} + 3 × {eur(s.tariffs.extraPassenger)} (5e, 6e et 7e passagers)</li>
                <li>Tout le monde voyage ensemble</li>
                <li>Espace généreux pour les bagages</li>
              </ul>
            </div>
          </div>
          <p className="mt-4 text-xs text-ink-400">Calcul indicatif basé sur les forfaits officiels en vigueur, hors éventuelle majoration de réservation.</p>
        </div>
      </section>

      {/* Professionnels & hôtels — crème */}
      <section className="bg-cream py-20 sm:py-24" aria-labelledby="titre-pros">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="in-view">
            <p className="kicker">Professionnels</p>
            <h2 id="titre-pros" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Hôtels & entreprises</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Séminaires, délégations, roadshows, clients d&apos;hôtels à Paris, La Défense et dans le Val-d&apos;Oise :
              un interlocuteur unique et un van pour tout le groupe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/taxi/taxi-entreprises-hotels" className="btn rounded-full bg-ink-950 text-[#ead39a] hover:bg-ink-700">Offre professionnels <IconArrow size={14} /></Link>
              <Link href="/contact#hotels" className="btn rounded-full border border-ink-950 text-ink-950 hover:bg-ink-950 hover:text-[#ead39a]">Espace réceptionnistes</Link>
            </div>
          </div>
          <ul className="in-view grid gap-4 sm:grid-cols-2">
            {[
              ["Réservation prioritaire", "Pour les réceptions d'hôtels partenaires."],
              ["Facture détaillée", "Avec TVA, envoyée par e-mail pour les notes de frais."],
              ["Facturation mensuelle", "Possible pour les entreprises et hôtels partenaires."],
              ["Mise à disposition", "Le van et son chauffeur à l'heure, pour vos déplacements."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl bg-paper p-6 shadow-[0_12px_40px_-24px_rgba(60,40,10,.35)]">
                <h3 className="font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm text-ink-400">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Zones — blanc */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="titre-zones">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="in-view max-w-3xl">
            <p className="kicker">Zones desservies</p>
            <h2 id="titre-zones" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Paris, Val-d&apos;Oise, Hauts-de-Seine et aéroports</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Prise en charge sur réservation dans Paris et l&apos;ouest de l&apos;Île-de-France, pour aller vers les aéroports, les gares,
              les sites touristiques ou toute autre destination, y compris en longue distance sur devis.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {zones.map(([t, list]) => (
              <div key={t} className="in-view">
                <h3 className="border-b-2 border-gold-500 pb-3 text-sm font-bold uppercase tracking-[0.1em] text-white">{t}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {list.map((z) => {
                    const href = zoneLinks[z];
                    return href ? (
                      <li key={z}><Link href={href} className="block rounded-full bg-cream px-3.5 py-1.5 text-sm text-ink-300 underline decoration-gold-500/50 underline-offset-4 hover:text-gold-400">{z}</Link></li>
                    ) : (
                      <li key={z} className="rounded-full bg-cream px-3.5 py-1.5 text-sm text-ink-300">{z}</li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs — noir */}
      <section className="theme-dark py-20 sm:py-24" aria-labelledby="titre-tarifs">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="in-view">
            <p className="kicker">Tarifs officiels</p>
            <h2 id="titre-tarifs" className="mt-5 font-display text-4xl text-white sm:text-5xl">Forfaits aéroports Paris</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Prix fixés par la Préfecture de Police, bagages inclus, quel que soit le trafic.
              Supplément de {eur(s.tariffs.extraPassenger)} par passager à partir du 5e.
            </p>
            <Link href="/tarifs" className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-gold-400 hover:text-gold-300">
              Tarifs et moyens de paiement <IconArrow size={14} />
            </Link>
          </div>
          <table className="in-view w-full self-center text-left">
            <tbody>
              {[
                ["Roissy-CDG", "Paris rive droite", s.tariffs.cdgRiveDroite],
                ["Roissy-CDG", "Paris rive gauche", s.tariffs.cdgRiveGauche],
                ["Orly", "Paris rive droite", s.tariffs.orlyRiveDroite],
                ["Orly", "Paris rive gauche", s.tariffs.orlyRiveGauche],
              ].map(([a, b, v]) => (
                <tr key={`${a}${b}`} className="border-b border-white/[0.09] first:border-t">
                  <td className="py-5 pr-4 text-sm text-ink-300"><span className="font-semibold text-white">{a}</span> <span className="text-gold-600">↔</span> {b}</td>
                  <td className="py-5 text-right font-display text-3xl text-gold-400">{eur(v as number)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mag — crème */}
      <section className="bg-cream py-20 sm:py-24" aria-labelledby="titre-mag">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="kicker">Le Mag</p>
              <h2 id="titre-mag" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Que faire à Paris ce week-end ?</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-300">Idées de sorties, conseils aéroports et excursions : nos guides pour profiter de Paris.</p>
            </div>
            <Link href="/mag" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-gold-400 hover:text-gold-600">
              Tous les articles <IconArrow size={14} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mag.map((a) => <MagCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>

      {/* FAQ — blanc */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="titre-faq">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="in-view">
            <p className="kicker">Questions fréquentes</p>
            <h2 id="titre-faq" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Tout savoir avant de réserver</h2>
          </div>
          <div className="in-view divide-y divide-ink-700 border-y border-ink-700">
            {faq.map(([q, r]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-white">
                  {q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream text-gold-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-10 text-[15px] leading-relaxed text-ink-300">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Appel final — or */}
      <section className="theme-gold py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-display text-5xl leading-[1.02] text-white sm:text-6xl">
            Un van disponible, maintenant.
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SITE.phoneHref} className="btn rounded-full bg-ink-950 !px-8 !py-5 text-[#ead39a] hover:bg-ink-800"><IconPhone size={16} /> {SITE.phoneDisplay}</a>
            <Link href="#reserver" className="btn rounded-full border-2 border-ink-950 !px-8 !py-5 text-ink-950 hover:bg-ink-950 hover:text-[#ead39a]">Réserver en ligne</Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
