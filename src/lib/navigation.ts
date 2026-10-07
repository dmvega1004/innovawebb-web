export type NavLink = {
  href: string;
  label: string;
};

// Una sola lista para la cabecera y el pie: si se añade una página, se añade aquí.
// /nosotros existe pero no está aquí hasta que tenga contenido real; mientras
// tanto también lleva robots: { index: false }.
export const mainNavLinks: NavLink[] = [
  { href: "/servicios", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/contacto", label: "Contacto" },
];
