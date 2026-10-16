export type NavLink = {
  href: string;
  label: string;
};

// Una sola lista para la cabecera y el pie: si se añade una página, se añade aquí.
// El orden sigue el recorrido de quien compra: qué hacemos, qué hemos hecho,
// cómo trabajamos, quiénes somos y, al final, escribir. Nosotros va justo antes
// de Contacto porque responde la última duda antes de escribir: «¿puedo
// confiarles esto?».
export const mainNavLinks: NavLink[] = [
  { href: "/servicios", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
