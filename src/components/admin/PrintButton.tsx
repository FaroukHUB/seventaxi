"use client";

import { IconPrint } from "../icons";

export function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn-call !py-2.5">
      <IconPrint size={16} /> Imprimer / PDF
    </button>
  );
}
