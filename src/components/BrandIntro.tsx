// Entrada de marca de la portada: el isotipo se dibuja, aparece el eslogan y
// el bloque se desvanece para que la red de nodos ocupe su sitio.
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
// aria-hidden: es decoración; el logo con nombre ya está en la cabecera.
// pointer-events-none: nunca bloquea un toque ni un clic sobre la red.
export function BrandIntro() {
  return (
    <div
      aria-hidden="true"
      className="brand-intro pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-60 flex-col items-center justify-center gap-3 lg:inset-y-0 lg:right-0 lg:left-(--text-end) lg:h-auto"
    >
      {/* El isotipo de public/isotipo.svg, en línea para poder animar sus
          trazos. El viewBox ya incluye la traslación y la escala que el
          archivo hace con un <g>. La W va en currentColor (text-fg) para que
          cambie con el tema; la flecha, en el cian de marca en los dos temas,
          como en el logo de la cabecera: es el logotipo, no texto.
          pathLength="1" permite animar el trazo de la W de 0 a 1 sin conocer
          su longitud real. */}
      <svg viewBox="5 16 87.354 65" width="79" height="59" className="text-fg">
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
      <p className="brand-intro-slogan font-display text-lg font-medium text-fg-muted">
        Tecnología que se ve en tu web.
      </p>
    </div>
  );
}
