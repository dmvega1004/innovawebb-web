"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Componente de cliente solo porque necesita saber en qué página está: la
// cabecera es compartida y, como Server Component, no conoce la ruta actual.
export function HeaderCta() {
  const pathname = usePathname();

  // En la portada, el botón del encabezado ya es la acción principal: este
  // duplicaría el magenta en la misma pantalla.
  if (pathname === "/") {
    return null;
  }

  return (
    // Solo desde 1024 px: entre 768 y 1024 no cabe junto a los cinco enlaces,
    // y «Contacto» ya está en el menú.
    // hover:brightness-90 oscurece el magenta sin inventar un color nuevo, y
    // al oscurecerlo el contraste con el blanco sube en vez de bajar.
    <Link
      href="/contacto"
      className="hidden rounded-full bg-brand-magenta px-5 py-2.5 font-display font-medium text-white hover:brightness-90 lg:inline-flex"
    >
      Pide un diagnóstico
    </Link>
  );
}
