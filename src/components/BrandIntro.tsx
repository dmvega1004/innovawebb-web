import Image from "next/image";

// Entrada de marca de la portada: una capa a pantalla completa. El isotipo se
// dibuja, se descubre el nombre, aparece el eslogan, todo se queda quieto un
// momento y la capa se desvanece para dejar ver la portada (2,3 s en total).
//
// La página está entera debajo desde el primer pintado: el titular no se oculta
// ni se retrasa, porque es el LCP. La capa es fixed, así que no ocupa sitio en
// el diseño y el CLS sigue en 0. z-50 empata con la cabecera y gana por ir
// después en el HTML; el botón de WhatsApp (z-40) también queda debajo.
//
// La animación es solo CSS y está en globals.css (.brand-intro): si el
// JavaScript no carga, la capa desaparece igual. Por defecto tiene display:
// none; solo existe con prefers-reduced-motion: no-preference. Que salga al
// abrir o recargar, y no al volver a / navegando, lo decide FirstLoadOnly.
//
// aria-hidden: es decoración; el logo con nombre ya está en la cabecera.
// pointer-events-none: nunca bloquea un toque, un clic ni el scroll.
export function BrandIntro() {
  return (
    <div
      aria-hidden="true"
      className="brand-intro pointer-events-none fixed inset-0 z-50 items-center justify-center bg-surface"
    >
      {/* El logo va en su propia caja para desvanecerse antes que el fondo: si
          salieran a la vez, se cruzaría con el titular. */}
      <div className="brand-intro-logo flex flex-col items-center gap-3">
        {/* El isotipo de public/isotipo.svg, en línea para poder animar sus
            trazos. El viewBox ya incluye la traslación y la escala que el
            archivo hace con un <g>. La W va en currentColor (text-fg) para que
            cambie con el tema; la flecha, en el cian de marca en los dos temas,
            como en el logo de la cabecera: es el logotipo, no texto.
            pathLength="1" permite animar el trazo de la W de 0 a 1 sin conocer
            su longitud real. */}
        <svg
          viewBox="5 16 87.354 65"
          width="140"
          height="104"
          className="h-auto w-[140px] text-fg lg:w-[200px]"
        >
          <g className="brand-intro-arrow" fill="var(--color-brand-cyan)">
            <path
              d="M68 74 L80.6 40.78"
              fill="none"
              stroke="var(--color-brand-cyan)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <polygon points="90,16 92.35,43.63 69.91,35.12" />
          </g>
          <path
            className="brand-intro-w"
            d="M12 26 L31 74 L50 44 L68 74"
            pathLength="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {/* El nombre sale de los mismos archivos del logo que la cabecera, que ya
            los descarga los dos (eager): aquí no cuestan ni un byte de red, y en
            el HTML solo pesan dos <img>. Poner en línea los trazos de las letras
            costaba unos 1.000 B más de Brotli, porque las coordenadas comprimen
            mal y el App Router las repite en sus datos. El recorte al nombre
            está en globals.css (.brand-intro-name). dark: por el mismo motivo
            que en la cabecera: un token de color no puede cambiar un archivo. */}
        <div className="brand-intro-name w-[240px] lg:w-[340px]">
          <Image
            src="/logo-horizontal.svg"
            alt=""
            width={213}
            height={28}
            loading="eager"
            className="dark:hidden"
          />
          <Image
            src="/logo-horizontal-negativo.svg"
            alt=""
            width={213}
            height={28}
            loading="eager"
            className="hidden dark:inline"
          />
        </div>
        <p className="brand-intro-slogan font-display text-lg font-medium text-fg-muted">
          Tecnología que se ve en tu web.
        </p>
      </div>
    </div>
  );
}
