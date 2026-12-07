import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };
export const dynamic = "force-dynamic";

const todo = (v: string) => v || "[à compléter dans l'admin › Paramètres]";

export default async function Page() {
  const { company: c } = await getSettings();
  return (
    <>
      <PageHeader kicker="Informations légales" title="Mentions légales" />
      <Prose>
        <h2>Éditeur du site</h2>
        <p>{c.tradeName} — entrepreneur individuel (EI)<br />Siège : {c.address}<br />SIREN : {c.siret ? c.siret.replace(/\s/g, "").slice(0, 9).replace(/(\d{3})(?=\d)/g, "$1 ") : todo("")}<br />SIRET : {todo(c.siret)}<br />Code APE : 49.32Z — Transports de voyageurs par taxis<br />Inscrite au répertoire SIRENE depuis le 8 août 2005<br />N° TVA intracommunautaire : {todo(c.vatNumber)}<br />Autorisation de stationnement / carte professionnelle : {todo(c.licence)}<br />Téléphone : {c.phone} — E-mail : {c.email}</p>
        <h2>Directeur de la publication</h2>
        <p>L&apos;exploitant de l&apos;entreprise {c.tradeName}, joignable au {c.phone} ou à {c.email}.</p>
        <h2>Hébergement</h2>
        <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com</p>
        <h2>Propriété intellectuelle</h2>
        <p>L&apos;ensemble des contenus (textes, photos, logo) est la propriété de {c.tradeName}. Toute reproduction sans autorisation est interdite.</p>
        <h2>Médiation de la consommation</h2>
        <p>Conformément à l&apos;article L.612-1 du Code de la consommation, le client peut recourir gratuitement à un médiateur de la consommation : [coordonnées du médiateur à compléter].</p>
      </Prose>
    </>
  );
}
