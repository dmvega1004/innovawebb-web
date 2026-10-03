import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Contacto | InnovaWebb",
  description: "[PENDIENTE: descripción de la página de contacto]",
};

export default function ContactPage() {
  return (
    <PlaceholderPage
      title="Contacto"
      pendingItems={[
        "formulario de contacto",
        "tiempo de respuesta habitual",
        "horario de atención",
      ]}
    />
  );
}
