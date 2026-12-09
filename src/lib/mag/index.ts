/**
 * Le Mag Seven Taxi — guides tourisme et pratiques pour Paris et l'Île-de-France.
 * Contenu « intemporel » : pas de dates d'événements ni de prix de billetterie qui changent.
 * Pour les horaires et tarifs des lieux, on renvoie toujours aux sites officiels (sources).
 * Les jetons {{cdgRiveDroite}}, {{extraPassenger}}… sont remplacés par les tarifs de l'admin.
 * Les images sont des illustrations générées (légendées comme telles).
 */


export * from "./types";
import { article as queFaireAParisCeWeekEnd } from "./articles/que-faire-a-paris-ce-week-end";
import { article as roissyCdgParisEnGroupe } from "./articles/roissy-cdg-paris-en-groupe";
import { article as orlyParisTaxiVan } from "./articles/orly-paris-taxi-van";
import { article as disneylandParisEnTaxiVan } from "./articles/disneyland-paris-en-taxi-van";
import { article as versaillesDepuisParis } from "./articles/versailles-depuis-paris";
import { article as laDefenseBezonsTransportGroupe } from "./articles/la-defense-bezons-transport-groupe";
import { article as garesParisiennesTaxi } from "./articles/gares-parisiennes-taxi";
import { article as taxiPmrParisFauteuilRoulant } from "./articles/taxi-pmr-paris-fauteuil-roulant";
import { article as guideRoissy } from "./articles/comment-aller-a-roissy-cdg-depuis-paris";
import { article as guideOrly } from "./articles/comment-aller-a-orly-depuis-paris";
import { article as guideGares } from "./articles/se-deplacer-entre-gares-parisiennes";
import { article as guideMetro } from "./articles/metro-paris-sites-touristiques-quelle-ligne";
import { article as guidePmr } from "./articles/paris-fauteuil-roulant-transports-accessibles";
import type { MagArticle } from "./types";

export const MAG: MagArticle[] = [
  guideRoissy,
  guideOrly,
  guideGares,
  guideMetro,
  guidePmr,
  queFaireAParisCeWeekEnd,
  roissyCdgParisEnGroupe,
  orlyParisTaxiVan,
  disneylandParisEnTaxiVan,
  versaillesDepuisParis,
  laDefenseBezonsTransportGroupe,
  garesParisiennesTaxi,
  taxiPmrParisFauteuilRoulant,
];

export const getArticle = (slug: string) => MAG.find((a) => a.slug === slug);
