"use client";

import { Download } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button type="button" onClick={() => window.print()}>
      <Download size={15} aria-hidden="true" /> Salvar currículo em PDF
    </button>
  );
}
