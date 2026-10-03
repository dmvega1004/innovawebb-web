import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Política de privacidad | InnovaWebb",
  description: "[PENDIENTE: descripción de la política de privacidad]",
};

export default function PrivacyPage() {
  return (
    <PlaceholderPage
      title="Política de privacidad"
      pendingItems={[
        "texto legal revisado conforme a la Ley 1581 de 2012",
        "responsable del tratamiento de datos",
        "datos que recoge el formulario y para qué se usan",
      ]}
    />
  );
}
