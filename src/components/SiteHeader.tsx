import Image from "next/image";
import Link from "next/link";
import { HeaderCta } from "@/components/HeaderCta";
import { MainNav } from "@/components/MainNav";

export function SiteHeader() {
  return (
    // sticky crea el contexto de posición del menú móvil, que se despliega
    // justo debajo de la cabecera y a todo su ancho.
    <header className="sticky top-0 z-50 border-b border-brand-ink/10 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link href="/" className="shrink-0">
          {/* El logo mide 1234 × 162: a 28 px de alto le corresponden 213 de ancho. */}
          <Image
            src="/logo-horizontal.svg"
            alt="InnovaWebb, ir al inicio"
            width={213}
            height={28}
            preload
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
