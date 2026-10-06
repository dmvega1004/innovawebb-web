import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Casos | InnovaWebb",
  description: "[PENDIENTE: descripción de los casos de clientes]",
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
