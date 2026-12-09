"use client";

import { useEffect, useState } from "react";

export const PLACE_SUGGESTIONS = [
  "Aéroport Roissy-CDG", "Aéroport d'Orly", "Aéroport de Beauvais", "Gare du Nord", "Gare de Lyon",
  "Gare Montparnasse", "Gare de l'Est", "Gare Saint-Lazare", "Gare d'Austerlitz", "La Défense", "Bezons",
  "Disneyland Paris", "Château de Versailles", "Tour Eiffel",
];

/** Champ adresse avec suggestions (lieux fréquents + Base Adresse Nationale). */
export function AddressInput(props: {
  id: string; name: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean; className?: string;
}) {
  const { id, name, value, onChange, placeholder, required, className = "field" } = props;
  const [found, setFound] = useState<string[]>([]);
  useEffect(() => {
    const q = value.trim();
    if (q.length < 4 || PLACE_SUGGESTIONS.includes(q)) return setFound([]);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5&autocomplete=1`, { signal: ctrl.signal });
        const j = (await r.json()) as { features?: { properties: { label: string } }[] };
        setFound((j.features || []).map((f) => f.properties.label));
      } catch {
        /* hors ligne : on garde les suggestions fixes */
      }
    }, 300);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [value]);
  const options = [...new Set([...found, ...PLACE_SUGGESTIONS])];
  return (
    <>
      <input id={id} name={name} required={required} list={`${id}-list`} className={className} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
      <datalist id={`${id}-list`}>{options.map((s) => <option key={s} value={s} />)}</datalist>
    </>
  );
}
