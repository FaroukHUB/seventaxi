import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";
import { IconBolt, IconLeaf, IconLuggage, IconSeat, IconShield, IconSnow, IconUsers, IconWheelchair } from "@/components/icons";

export const metadata: Metadata = {
  title: "Le véhicule – Peugeot e-Expert Hydrogen 7 places",
  description: "Van taxi Peugeot e-Expert Hydrogen noir, vitres teintées, climatisation multizone, 7 places, rampe d'accès fauteuil roulant (TPMR) et espace bagages. Zéro émission, silencieux et confortable.",
  alternates: { canonical: "/vehicule" },
};
export const dynamic = "force-dynamic";

export default async function Vehicule() {
  const s = await getSettings();
  const photos = [
    { src: "/images/van-avant.jpg", alt: "Van noir Peugeot e-Expert Hydrogen, vue avant trois-quarts", cls: "md:col-span-2 md:row-span-2" },
    { src: "/images/van-profil.jpg", alt: "Van vu de profil, vitres teintées", cls: "" },
    { src: "/images/badge-hydrogen.jpg", alt: "Badge e-Expert Hydrogen", cls: "" },
    ...(s.features.pmrEnabled ? [{ src: "/images/van-rampe-pmr.jpg", alt: "Rampe d'accès arrière et plancher surbaissé du van TPMR", cls: "md:col-span-3 aspect-[16/7]" }] : []),
  ];
  const equip = [
    { icon: IconUsers, t: "7 places", d: "Jusqu'à 7 passagers assis (hors chauffeur), sièges dépliés et rampe rabattue en plancher plat" },
    { icon: IconLuggage, t: "Espace bagages", d: "Espace généreux pour les bagages ou le matériel médical" },
    { icon: IconSnow, t: "Climatisation multizone", d: "Confort thermique pour tous les rangs" },
    { icon: IconBolt, t: "Chargeurs smartphones", d: "Rechargez pendant le trajet" },
    { icon: IconSeat, t: "Portes latérales coulissantes", d: "Montée et descente faciles" },
    { icon: IconShield, t: "Vitres teintées", d: "Discrétion et intimité à bord" },
    { icon: IconLeaf, t: "Hydrogène", d: "Zéro émission : seule de la vapeur d'eau sort du véhicule" },
    ...(s.features.pmrEnabled ? [{ icon: IconWheelchair, t: "Van TPMR", d: "Rampe arrière antidérapante, plancher surbaissé, ancrage homologué 4 points et ceinture dédiée" }] : []),
  ];
  return (
    <>
      <PageHeader kicker="Le véhicule" title="Peugeot e-Expert Hydrogen" text="Un van noir élégant aux vitres teintées, silencieux et spacieux, pour voyager à plusieurs dans le confort et la discrétion." />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-3 md:grid-cols-3">
          {photos.map((p) => (
            <div key={p.src} className={`in-view relative aspect-[4/3] overflow-hidden ${p.cls}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 66vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-400">Photos de l&apos;intérieur à venir.</p>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {equip.map((e, i) => (
            <div key={e.t} className="in-view card p-5" style={{ transitionDelay: `${i * 50}ms` }}>
              <e.icon size={24} className="text-gold-400" />
              <h2 className="mt-3 font-semibold text-white">{e.t}</h2>
              <p className="mt-1 text-sm text-ink-400">{e.d}</p>
            </div>
          ))}
        </div>

        {s.features.pmrEnabled && (
          <div className="in-view card mt-16 p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.18em] text-ink-400">Transport de Personnes à Mobilité Réduite</p>
            <h2 className="mt-2 font-display text-3xl text-white">Van TPMR – confort et accessibilité sur mesure à Paris</h2>
            <p className="mt-4 leading-relaxed text-ink-300">
              Déplacez-vous en toute sérénité dans Paris et en Île-de-France à bord de notre van spécialement aménagé pour le Transport de Personnes à Mobilité Réduite (TPMR).
              Grâce à son plancher surbaissé et sa rampe d&apos;accès antidérapante, l&apos;embarquement en fauteuil roulant (manuel ou électrique) s&apos;effectue directement par l&apos;arrière, en douceur et sans effort.
              Le véhicule est équipé d&apos;un système d&apos;ancrage homologué à 4 points et d&apos;une ceinture de sécurité dédiée pour garantir un maintien optimal tout au long du trajet.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ["Configuration PMR", "1 passager en fauteuil roulant + jusqu'à 5 accompagnants (sièges rabattables latéraux et banquette avant)."],
                ["Configuration groupe / famille", "Jusqu'à 7 passagers assis (hors chauffeur), sièges dépliés et rampe rabattue en plancher plat."],
                ["Équipements à bord", "Climatisation multizone, vitres teintées, portes latérales coulissantes, espace généreux pour les bagages ou le matériel médical."],
              ].map(([t, d]) => (
                <div key={t} className="border-l-2 border-gold-500 pl-4">
                  <h3 className="font-semibold text-white">{t}</h3>
                  <p className="mt-1 text-sm text-ink-400">{d}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="in-view card mt-16 grid gap-6 p-8 md:grid-cols-3">
          {[
            ["0 g", "de CO₂ à l'échappement"],
            ["~5 min", "pour un plein d'hydrogène"],
            ["Silencieux", "moteur électrique, aucune vibration"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="font-display text-4xl text-gold-300">{v}</p>
              <p className="mt-1 text-sm text-ink-400">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
