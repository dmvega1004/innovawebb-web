import Image from "next/image";
import Link from "next/link";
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
          {/* Solo desde 1024 px: entre 768 y 1024 no cabe junto a los cinco
              enlaces, y «Contacto» ya está en el menú. */}
          {/* hover:brightness-90 oscurece el magenta sin inventar un color nuevo,
              y al oscurecerlo el contraste con el blanco sube en vez de bajar. */}
          <Link
            href="/contacto"
            className="hidden rounded-full bg-brand-magenta px-5 py-2.5 font-display font-medium text-white hover:brightness-90 lg:inline-flex"
          >
            Pide un diagnóstico
          </Link>
        </div>
      </div>
    </header>
  );
}
