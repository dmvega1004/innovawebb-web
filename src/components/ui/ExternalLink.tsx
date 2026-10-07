import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

// Enlace a otro sitio: <a> y no next/link, porque next/link es para navegar
// dentro de esta aplicación. Abre en pestaña nueva, y por eso lo avisa dos
// veces: con la flecha para quien ve y con texto oculto para quien usa lector
// de pantalla. rel="noopener noreferrer" impide que la página abierta pueda
// controlar esta pestaña con window.opener.
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-1 inline-block size-4 align-[-0.125em]"
      >
        <path d="M8 4H4v12h12v-4M11 3h6v6M17 3 9 11" />
      </svg>
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
