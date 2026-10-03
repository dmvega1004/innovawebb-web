export type NavLink = {
  href: string;
  label: string;
};

// Una sola lista para la cabecera y el pie: si se añade una página, se añade aquí.
export const mainNavLinks: NavLink[] = [
  { href: "/servicios", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
