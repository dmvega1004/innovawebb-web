export type NavLink = {
  href: string;
  label: string;
};

// Una sola lista para la cabecera y el pie: si se añade una página, se añade aquí.
// /casos y /nosotros existen pero no están aquí hasta que tengan contenido
// real; mientras tanto también llevan robots: { index: false }.
export const mainNavLinks: NavLink[] = [
  { href: "/servicios", label: "Servicios" },
  { href: "/proceso", label: "Proceso" },
  { href: "/contacto", label: "Contacto" },
];
