# Seven Taxi — site + espace de gestion

Site vitrine (taxi van 7/8 places, Paris · Bezons · La Défense) et tableau de bord de gestion
(réservations, planning, factures, clients, dépenses, rapports).

**Stack** : Next.js 16 · React 19 · Tailwind CSS 4 · Prisma · PostgreSQL (Neon) · hébergement Vercel.

## Pages publiques

| URL | Contenu |
|---|---|
| `/` | Hero animé (le van sort de la nuit, phares), atouts, réservation, services, véhicule, forfaits, avis |
| `/services` | Aéroports & gares, hôtels & entreprises, excursions, PMR (masquable) |
| `/vehicule` | Peugeot e-Expert Hydrogen, galerie, équipements |
| `/tarifs` | Forfaits aéroports officiels, supplément passagers, moyens de paiement |
| `/contact` | Contact, WhatsApp, **espace hôtels & entreprises** (réservation prioritaire) |
| `/cgv`, `/mentions-legales`, `/confidentialite` | Pages légales (remplies avec les infos des Paramètres) |

Appel rapide `07 64 32 64 32` : barre fixe en bas d'écran sur mobile + bouton fixe sur ordinateur.

## Espace de gestion — `/admin`

- **Tableau de bord** : CA du jour/mois (comparé au mois précédent), projection fin de mois, résultat
  (CA − dépenses), montants à encaisser, objectif mensuel.
- **Alertes automatiques** : course proche non confirmée, **conflits de planning** (un seul véhicule),
  factures en retard, courses terminées non encaissées, courses à clôturer, messages non lus.
- **Analyse automatique** : créneau de plus forte demande, part de CA par destination, meilleur hôtel
  partenaire, part de courses de groupe, coût hydrogène / 100 km, part des réservations venant du site.
- **Réservations** : filtres, recherche, fiche détaillée (statut en un clic, prix, estimation forfait,
  suivi du vol, Waze / itinéraire, messages WhatsApp pré-remplis, encaissement, lien de paiement Stripe).
- **Planning** semaine.
- **Factures & reçus** : numérotation continue (FA-2026-0001 / RE-2026-0001), mentions légales,
  TVA 10 % ou franchise (art. 293 B), impression / PDF, **facture mensuelle groupée** pour hôtels.
- **Clients** (CRM), **Dépenses** (hydrogène avec kg et compteur), **Rapports** + **export CSV** comptable.
- **Alertes en direct** : son + notification navigateur à chaque nouvelle demande. Installable sur
  téléphone (ajouter à l'écran d'accueil).
- **Paramètres** : entreprise (SIRET, adresse…), TVA, tarifs, objectif, activer/masquer l'offre PMR,
  ouvrir/fermer les réservations en ligne.

## Variables d'environnement

Voir `.env.example`. Indispensables en production : `DATABASE_URL`, `ADMIN_EMAIL`,
`ADMIN_PASSWORD_HASH` (ou `ADMIN_PASSWORD`), `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`.
Optionnelles : `STRIPE_SECRET_KEY` (liens de paiement), `RESEND_API_KEY` + `NOTIFY_EMAIL` (e-mail à chaque réservation).

Générer un hash de mot de passe :

```bash
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 10))" 'MonMotDePasse'
```

## Développement local

```bash
npm install
cp .env.example .env   # puis renseigner DATABASE_URL, etc.
npx prisma db push
npm run db:seed        # données de démonstration — jamais en production
npm run dev
```

## Domaine Hostinger → Vercel

Dans Vercel : projet › Settings › Domains › ajouter `seventaxi.fr` et `www.seventaxi.fr`.
Puis dans Hostinger › Domaines › DNS :

| Type | Nom | Valeur |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

(supprimer les anciens enregistrements A/CNAME de `@` et `www`). Vercel affiche les valeurs exactes
à utiliser et active le HTTPS automatiquement.

## Logo

Le logotype actuel est provisoire. Déposer le logo officiel (PNG transparent ou SVG) dans
`public/images/logo.png` et l'utiliser dans `src/components/site/Logo.tsx`.
