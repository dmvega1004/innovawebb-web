import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Proceso | InnovaWebb",
  description: "[PENDIENTE: descripción del proceso de trabajo]",
};

export default function ProcessPage() {
  return (
    <PlaceholderPage
      title="Proceso"
      pendingItems={[
        "fases del proyecto, del diagnóstico a la entrega",
        "tiempos aproximados de cada fase",
        "qué necesita aportar el cliente",
      ]}
    />
  );
}
