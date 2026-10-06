import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Casos | InnovaWebb",
  description: "[PENDIENTE: descripción de los casos de clientes]",
  // Página marcador, fuera del menú: que Google no la indexe si la encuentra
  // por otro camino. Quitarlo cuando tenga contenido real.
  robots: { index: false },
};

export default function CasesPage() {
  return (
    <PlaceholderPage
      title="Casos"
      pendingItems={[
        "resumen del caso TAELCO SYSTEMS",
        "otros casos con permiso del cliente",
        "métricas medidas antes y después",
      ]}
    />
  );
}
