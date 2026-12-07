import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { BookingForm } from "@/components/site/BookingForm";
import { getSettings } from "@/lib/settings";
import { eur } from "@/lib/format";
import { SITE } from "@/lib/site";
import { IconArrow, IconPhone } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const s = await getSettings();
  const pmr = s.features.pmrEnabled;

  const atouts = [
    ["Grande capacité", "Jusqu'à 7 ou 8 passagers et autant de valises. Groupes, familles, collègues : tout le monde voyage ensemble."],
    ["Zéro émission", "Peugeot e-Expert Hydrogen récent, silencieux, spacieux et climatisé. Il ne rejette que de la vapeur d'eau."],
    ["Paiement libre", "En ligne lors de la réservation, ou à bord : carte bancaire, sans contact, Apple Pay, espèces."],
    ["Voies réservées", "Couloirs de bus et voies taxis : nous contournons les bouchons d'Île-de-France."],
    ...(pmr ? [["Accessible PMR", "Rampe d'accès arrière pour voyager dans son fauteuil roulant, sans transfert pénible."]] : []),
  ];

  const services = [
    ["Aéroports & gares", "Roissy-CDG, Orly, Beauvais et toutes les gares parisiennes. Accueil avec pancarte nominative, suivi du vol.", "/services"],
    ["Hôtels & entreprises", "Séminaires, délégations, clients d'hôtels à Bezons, La Défense et Paris. Facture détaillée pour notes de frais.", "/contact#hotels"],
    ["Excursions", "Disneyland Paris, Château de Versailles, et longues distances partout en France sur devis.", "/services"],
    ...(pmr ? [["Transport PMR", "Prise en charge sécurisée des personnes à mobilité réduite grâce à la rampe intégrée.", "/services"]] : []),
  ];

  return (
    <>
      <Hero pmrEnabled={pmr} />

      {/* Atouts */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8" aria-labelledby="atouts">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="in-view">
            <p className="kicker">Pourquoi Seven Taxi</p>
            <h2 id="atouts" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">
              Un seul véhicule, <em className="text-gold-400">tout le groupe</em>.
            </h2>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {atouts.map(([t, d], i) => (
              <li key={t} className="in-view border-t border-white/[0.09] py-7" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-600">0{i + 1}</span>
                <h3 className="mt-2 text-[13px] font-bold uppercase tracking-[0.14em] text-white">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Réservation */}
      <section id="reserver" className="scroll-mt-16 border-y border-white/[0.07] bg-ink-900 py-24" aria-labelledby="titre-resa">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="in-view">
            <p className="kicker">Réservation</p>
            <h2 id="titre-resa" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Réservez votre van</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Indiquez votre trajet : nous vous confirmons la course rapidement par téléphone ou WhatsApp.
              Pour les aéroports, le forfait officiel s&apos;affiche automatiquement.
            </p>
            <dl className="mt-10 space-y-6 border-l border-gold-700/60 pl-6 text-sm">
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
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-ink-400">Course immédiate</span>
              <span className="mt-1 flex items-center gap-3 font-display text-4xl text-gold-400 group-hover:text-gold-300">
                <IconPhone size={26} /> {SITE.phoneDisplay}
              </span>
            </a>
          </div>
          <div className="in-view">
            <BookingForm tariffs={s.tariffs} pmrEnabled={pmr} onlinePayment={s.features.onlinePaymentEnabled} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8" aria-labelledby="titre-services">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Services</p>
            <h2 id="titre-services" className="mt-5 font-display text-4xl text-white sm:text-5xl">Un van, toutes vos courses</h2>
          </div>
          <Link href="/services" className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 hover:text-gold-300">
            Tous les services <IconArrow size={14} />
          </Link>
        </div>
        <ul className="mt-12 border-b border-white/[0.09]">
          {services.map(([t, d, href], i) => (
            <li key={t} className="in-view">
              <Link href={href} className="group grid items-baseline gap-2 border-t border-white/[0.09] py-8 transition-colors hover:bg-ink-900 sm:grid-cols-[80px_1fr_1.4fr_40px] sm:gap-8 sm:px-4">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-600">0{i + 1}</span>
                <h3 className="font-display text-3xl text-white transition-colors group-hover:text-gold-300">{t}</h3>
                <p className="text-sm leading-relaxed text-ink-400">{d}</p>
                <IconArrow size={18} className="hidden text-gold-500 transition-transform group-hover:translate-x-1 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Véhicule */}
      <section className="border-y border-white/[0.07]" aria-labelledby="titre-vehicule">
        <div className="grid lg:grid-cols-2">
          <div className="in-view relative aspect-[4/3] lg:aspect-auto lg:min-h-[560px]">
            <Image src="/images/van-profil.jpg" alt="Van Peugeot e-Expert Hydrogen noir de Seven Taxi, vue de profil" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="in-view flex flex-col justify-center px-5 py-16 sm:px-12 lg:px-16">
            <p className="kicker">Le véhicule</p>
            <h2 id="titre-vehicule" className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">Peugeot e-Expert <em className="text-gold-400">Hydrogen</em></h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Un van noir aux vitres teintées, pensé pour la discrétion et le confort. Propulsion électrique
              à hydrogène : aucun bruit, aucune odeur, aucune émission polluante.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-y-3 text-sm text-ink-300">
              {["Climatisation arrière", "Grand espace jambes", "Chargeurs smartphones", "Sièges modulables", "Vitres teintées", pmr ? "Rampe PMR" : "Siège enfant"].map((e) => (
                <li key={e} className="flex items-center gap-3"><span className="h-px w-4 bg-gold-500" />{e}</li>
              ))}
            </ul>
            <Link href="/vehicule" className="btn-ghost mt-10 self-start">Découvrir le van <IconArrow size={14} /></Link>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8" aria-labelledby="titre-tarifs">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="in-view">
            <p className="kicker">Tarifs officiels</p>
            <h2 id="titre-tarifs" className="mt-5 font-display text-4xl text-white sm:text-5xl">Forfaits aéroports Paris</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-300">
              Prix fixés par la Préfecture de Police, bagages inclus, quel que soit le trafic.
              Supplément de {eur(s.tariffs.extraPassenger)} par passager à partir du 5e.
            </p>
            <Link href="/tarifs" className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 hover:text-gold-300">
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

      {/* Avis */}
      <section className="border-t border-white/[0.07] bg-ink-900 py-24" aria-labelledby="titre-avis">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="kicker">Avis clients</p>
          <h2 id="titre-avis" className="mt-5 font-display text-4xl text-white sm:text-5xl">Ils ont voyagé avec nous</h2>
          {/* À remplacer par les vrais avis Google Business Profile */}
          <div className="mt-12 grid gap-px bg-white/[0.08] md:grid-cols-3">
            {[
              ["Arrivée à CDG à 6 personnes avec 7 valises : un seul van, pancarte à notre nom, tout le monde ensemble.", "Famille, Roissy-CDG"],
              ["Réservé par la réception de notre hôtel à La Défense pour un groupe de clients. Ponctuel et très propre.", "Hôtel partenaire"],
              ["Transfert vers Disneyland avec la poussette. Van spacieux, paiement par carte à bord sans souci.", "Famille, Disneyland"],
            ].map(([t, a], i) => (
              <figure key={i} className="in-view bg-ink-900 p-8" style={{ transitionDelay: `${i * 80}ms` }}>
                <p className="font-display text-5xl leading-none text-gold-600">“</p>
                <blockquote className="mt-2 font-display text-xl leading-snug text-white">{t}</blockquote>
                <figcaption className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-400">{a} · exemple</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Appel final */}
      <section className="border-t border-gold-700/40 py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-display text-5xl leading-[1.02] text-white sm:text-6xl">
            Un van disponible, <em className="text-gold-400">maintenant.</em>
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SITE.phoneHref} className="btn-call !px-8 !py-5"><IconPhone size={16} /> {SITE.phoneDisplay}</a>
            <Link href="#reserver" className="btn-primary !px-8 !py-5">Réserver en ligne</Link>
          </div>
        </div>
      </section>
    </>
  );
}
