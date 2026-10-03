import type { Metadata } from "next";
import { Lato, Poppins } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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

export const metadata: Metadata = {
  title: "InnovaWebb | Software a medida, web y soluciones con IA",
  description: "¿Tu web es lenta o sigues con procesos manuales? Construimos sitios y software a medida con tecnología moderna. Diagnóstico gratuito, sin compromiso."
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
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
