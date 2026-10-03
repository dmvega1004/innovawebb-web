import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Servicios | InnovaWebb",
  description: "[PENDIENTE: descripción de los servicios de InnovaWebb]",
};

export default function ServicesPage() {
  return (
    <PlaceholderPage
      title="Servicios"
      pendingItems={[
        "lista de servicios",
        "alcance de cada servicio",
        "rangos de precio o forma de cotizar",
      ]}
    />
  );
}
