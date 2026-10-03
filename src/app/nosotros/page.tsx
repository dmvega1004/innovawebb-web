import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Nosotros | InnovaWebb",
  description: "[PENDIENTE: descripción de quién está detrás de InnovaWebb]",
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
