type ErrorIconProps = {
  className?: string;
};

// Círculo con signo de exclamación. Acompaña siempre a un texto de error: el
// color no puede ser la única señal (WCAG 1.4.1), porque hay quien no
// distingue el rojo. Es decorativo para lectores de pantalla, que ya leen el
// texto, por eso aria-hidden.
export function ErrorIcon({ className }: ErrorIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12a1 1 0 0 1 1 1v3.5a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1Zm0 9a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 15Z"
      />
    </svg>
  );
}
