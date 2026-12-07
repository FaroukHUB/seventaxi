import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";
import { IconBolt, IconLeaf, IconLuggage, IconSeat, IconShield, IconSnow, IconUsers, IconWheelchair } from "@/components/icons";

export const metadata: Metadata = {
  title: "Le véhicule – Peugeot e-Expert Hydrogen 7/8 places",
  description: "Van taxi Peugeot e-Expert Hydrogen noir, vitres teintées, climatisation arrière, 7/8 places et grand coffre. Zéro émission, silencieux et confortable.",
  alternates: { canonical: "/vehicule" },
};
export const dynamic = "force-dynamic";

export default async function Vehicule() {
  const s = await getSettings();
  const photos = [
    { src: "/images/van-avant.jpg", alt: "Van noir Peugeot e-Expert Hydrogen, vue avant trois-quarts", cls: "md:col-span-2 md:row-span-2" },
    { src: "/images/van-profil.jpg", alt: "Van vu de profil, vitres teintées", cls: "" },
    { src: "/images/badge-hydrogen.jpg", alt: "Badge e-Expert Hydrogen", cls: "" },
    ...(s.features.pmrEnabled ? [{ src: "/images/van-rampe-pmr.jpg", alt: "Intérieur et rampe d'accès PMR", cls: "md:col-span-3 aspect-[16/7]" }] : []),
  ];
  const equip = [
    { icon: IconUsers, t: "7/8 places", d: "Sièges confortables, grand espace pour les jambes" },
    { icon: IconLuggage, t: "Grand coffre", d: "Jusqu'à 7 ou 8 valises cabine et soute" },
    { icon: IconSnow, t: "Climatisation arrière", d: "Confort thermique pour tous les rangs" },
    { icon: IconBolt, t: "Chargeurs smartphones", d: "Rechargez pendant le trajet" },
    { icon: IconSeat, t: "Sièges modulables", d: "Configuration adaptée à votre groupe" },
    { icon: IconShield, t: "Vitres teintées", d: "Discrétion et intimité à bord" },
    { icon: IconLeaf, t: "Hydrogène", d: "Zéro émission : seule de la vapeur d'eau sort du véhicule" },
    ...(s.features.pmrEnabled ? [{ icon: IconWheelchair, t: "Rampe PMR", d: "Accès fauteuil roulant par l'arrière" }] : []),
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
