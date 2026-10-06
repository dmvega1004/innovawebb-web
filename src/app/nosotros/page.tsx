import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Nosotros | InnovaWebb",
  description: "[PENDIENTE: descripción de quién está detrás de InnovaWebb]",
  // Página marcador, fuera del menú: que Google no la indexe si la encuentra
  // por otro camino. Quitarlo cuando tenga contenido real.
  robots: { index: false },
};

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="Nosotros"
      pendingItems={[
        "quién está detrás de InnovaWebb",
        "cómo y desde dónde trabajamos",
        "foto real del equipo",
      ]}
    />
  );
}
