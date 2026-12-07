"use client";

import { useFormStatus } from "react-dom";
import { useEffect, useRef, useState } from "react";

export function SaveButton({ label = "Enregistrer les paramètres" }: { label?: string }) {
  const { pending } = useFormStatus();
  const was = useRef(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (was.current && !pending) {
      setSaved(true);
      const t = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(t);
    }
    was.current = pending;
  }, [pending]);
  return <button disabled={pending} className="btn-call">{pending ? "Enregistrement…" : saved ? "Enregistré ✓" : label}</button>;
}
