export type NavLink = {
  href: string;
  label: string;
};

// Una sola lista para la cabecera y el pie: si se añade una página, se añade aquí.
// El orden sigue el recorrido de quien compra: qué hacemos, qué hemos hecho,
// cómo trabajamos, quiénes somos y, al final, escribir. Nosotros va justo antes
// de Contacto porque responde la última duda antes de escribir: «¿puedo
// confiarles esto?».
// El blog va después de Proceso y fuera de ese recorrido: no es un paso de la
// compra sino lo que hace volver, y Nosotros y Contacto siguen cerrando.
export const mainNavLinks: NavLink[] = [
  { href: "/servicios", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

// Para reutilizar el nombre de una página del menú en otro sitio (las migas de
// pan) sin escribirlo dos veces. Si la ruta no existe, el build falla.
export function getNavLink(href: string): NavLink {
  const link = mainNavLinks.find((navLink) => navLink.href === href);
  if (!link) {
    throw new Error(`No hay un enlace de navegación para ${href}`);
  }
  return link;
}
