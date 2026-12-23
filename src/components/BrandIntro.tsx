import Image from "next/image";

// Entrada de marca de la portada: el isotipo se dibuja, se descubre el nombre,
// aparece el eslogan, todo se queda quieto para que se alcance a leer y el
// bloque se desvanece para que la red de nodos ocupe su sitio (unos 4 s).
//
// Vive en la zona de la red, no encima de la página: el titular, el párrafo y
// los botones se ven desde el primer pintado. Es absoluto, así que no ocupa
// sitio en el diseño y el CLS sigue en 0.
//
// Solo CSS, sin JavaScript: es un Server Component y la animación está en
// globals.css (.brand-intro). Por defecto tiene display: none; solo existe con
// prefers-reduced-motion: no-preference. Como no hay script que recuerde si ya
// se vio, se repite al volver a / navegando dentro del sitio, y es aceptable:
// no tapa nada.
//
// Por debajo de 1024 px va a la izquierda, con el mismo margen del contenido, y
// el eslogan baja a text-base: así el nombre y el eslogan terminan antes de la
// columna del botón de WhatsApp (medido desde 360 px de ancho). Al no cruzarse
// en horizontal, da igual a qué altura caiga el botón en cada pantalla.
//
// aria-hidden: es decoración; el logo con nombre ya está en la cabecera.
// pointer-events-none: nunca bloquea un toque ni un clic sobre la red.
export function BrandIntro() {
  return (
    <div
      aria-hidden="true"
      className="brand-intro pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-60 flex-col items-start justify-center gap-3 px-4 sm:px-8 lg:inset-y-0 lg:right-0 lg:left-(--text-end) lg:h-auto lg:items-center lg:px-0"
    >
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
        className="h-auto w-[100px] text-fg lg:w-[140px]"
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
      <div className="brand-intro-name w-[200px] lg:w-[240px]">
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
      <p className="brand-intro-slogan font-display text-base font-medium lg:text-lg text-fg-muted">
        Tecnología que se ve en tu web.
      </p>
    </div>
  );
}
