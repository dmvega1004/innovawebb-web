import type { Metadata } from "next";
import { Lato, Poppins } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { sharedOpenGraph } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";
import { businessJsonLd } from "@/lib/structured-data";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const title = "InnovaWebb | Software a medida, web y soluciones con IA";
const description =
  "¿Tu web es lenta o sigues con procesos manuales? Construimos sitios y software a medida con tecnología moderna. Diagnóstico gratuito, sin compromiso.";

// La imagen para compartir no se declara aquí: Next la toma de
// src/app/opengraph-image.png por convención de nombre. metadataBase es lo que
// convierte su ruta en una URL absoluta, que es lo único que leen WhatsApp,
// LinkedIn o Slack.
// Sin url a propósito: esto solo lo heredan las páginas que no usan
// pageMetadata (/estilos, /nosotros, el 404), y ninguna de ellas es la portada.
// Sin og:url, la plataforma usa la dirección que se compartió.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { ...sharedOpenGraph, title, description },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: algunas extensiones del navegador (traductores,
    // gestores de contraseñas, modo oscuro) añaden atributos a <html> antes de
    // que React hidrate, y eso dispara un aviso falso de diferencia con el
    // servidor. Solo afecta a los atributos de esta etiqueta, no a sus hijos.
    <html
      lang="es"
      suppressHydrationWarning
      className={`${poppins.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Quién es InnovaWebb, en todas las páginas. Ver src/lib/structured-data.ts. */}
        <JsonLd data={businessJsonLd()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
