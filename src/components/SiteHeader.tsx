import Image from "next/image";
import Link from "next/link";
import { HeaderCta } from "@/components/HeaderCta";
import { MainNav } from "@/components/MainNav";

export function SiteHeader() {
  return (
    // sticky crea el contexto de posición del menú móvil, que se despliega
    // justo debajo de la cabecera y a todo su ancho.
    <header className="sticky top-0 z-50 border-b border-fg/10 bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link href="/" className="shrink-0">
          {/* El logo mide 1234 × 162: a 28 px de alto le corresponden 213 de ancho.
              Hay dos logos porque un token de color no puede cambiar un archivo:
              el de tinta desaparece sobre fondo oscuro. dark: elige cuál se ve,
              como propone la documentación de next/image. Los dos son eager
              para que el visible no espere; el oculto cuesta 2,9 KB. */}
          <Image
            src="/logo-horizontal.svg"
            alt="InnovaWebb, ir al inicio"
            width={213}
            height={28}
            loading="eager"
            className="dark:hidden"
          />
          <Image
            src="/logo-horizontal-negativo.svg"
            alt="InnovaWebb, ir al inicio"
            width={213}
            height={28}
            loading="eager"
            className="hidden dark:inline"
          />
        </Link>

        <div className="flex items-center gap-6">
          <MainNav />
          <HeaderCta />
        </div>
      </div>
    </header>
  );
}
