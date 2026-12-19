import Link from "next/link";

// Botón principal (magenta). Es un componente y no solo una clase porque
// lleva dentro dos piezas: el texto y una flecha decorativa.
//
// Con el cursor encima sube 2 px, gana una sombra magenta suave y aparece una
// flecha que entra desde la izquierda. La flecha está en posición absoluta
// dentro del relleno derecho del botón, así que el botón no cambia de ancho
// (nada se mueve a su alrededor) y el texto se aparta un poco para dejarle
// sitio. Lleva aria-hidden: un lector de pantalla sigue leyendo solo el texto.
// Las clases (btn-primary…) están en globals.css, con el detalle de cada
// efecto.
export function PrimaryButton({ href, children }: { href: string; children: string }) {
  return (
    // group va aquí y no en el @apply: no genera CSS, solo marca al padre para
    // que el texto y la flecha reaccionen a su hover (group-hover:).
    <Link href={href} className="btn-primary group">
      <span className="btn-primary-label">{children}</span>
      <span aria-hidden="true" className="btn-primary-arrow">
        →
      </span>
    </Link>
  );
}
