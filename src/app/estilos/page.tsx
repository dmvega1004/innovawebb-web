import type { Metadata } from "next";

// Página de trabajo interna: no debe aparecer en buscadores ni en menús.
export const metadata: Metadata = {
  robots: { index: false },
};

type ColorToken = {
  name: string;
  className: string;
  hex: string;
};

// Las clases van escritas completas (no construidas con plantillas de texto)
// porque Tailwind solo genera las clases que encuentra literalmente en el código.
const colorTokens: ColorToken[] = [
  { name: "Cian InnovaWebb", className: "bg-brand-cyan", hex: "#00B7D0" },
  { name: "Cian Interacción", className: "bg-brand-cyan-hover", hex: "#0091A6" },
  { name: "Cian Texto", className: "bg-brand-cyan-text", hex: "#007A8C" },
  { name: "Azul Tinta", className: "bg-brand-ink", hex: "#0B1F2E" },
  { name: "Tinta Suave", className: "bg-brand-ink-soft", hex: "#16354A" },
  { name: "Magenta Acción", className: "bg-brand-magenta", hex: "#D81B60" },
  { name: "Gris Acero", className: "bg-brand-steel", hex: "#5F7285" },
  { name: "Gris Bruma", className: "bg-brand-mist", hex: "#F4F8FA" },
];

type TypeSample = {
  label: string;
  className: string;
  text: string;
};

const typeSamples: TypeSample[] = [
  {
    label: "Titular grande",
    className: "font-display text-4xl font-bold leading-tight sm:text-5xl",
    text: "Tecnología que se ve en tu web.",
  },
  {
    label: "Titular de sección",
    className: "font-display text-3xl font-bold",
    text: "Software a medida",
  },
  {
    label: "Subtítulo",
    className: "font-display text-xl font-medium text-brand-steel",
    text: "Sitios rápidos, construidos en Next.js y desplegados en Vercel.",
  },
  {
    label: "Etiqueta en mayúsculas",
    className:
      "font-display text-sm font-medium uppercase tracking-widest text-brand-steel",
    text: "Desarrollo web & IA",
  },
  {
    label: "Texto corrido",
    className: "font-sans text-base leading-relaxed",
    text: "Te escribo yo, no un bot. Revisamos tu sitio actual, medimos cuánto tarda en cargar y te decimos qué se puede mejorar con el presupuesto que tienes.",
  },
  {
    label: "Cifra destacada",
    className: "font-display text-5xl font-bold text-brand-cyan",
    text: "1.4 s",
  },
];

type ContrastRow = {
  hex: string;
  swatchClassName: string;
  ratio: string;
  normalText: boolean;
  largeText: boolean;
};

// Valores medidos, no calculados aquí: si cambia un color, hay que volver a medirlo.
const contrastRows: ContrastRow[] = [
  { hex: "#00B7D0", swatchClassName: "bg-brand-cyan", ratio: "2,42:1", normalText: false, largeText: false },
  { hex: "#0091A6", swatchClassName: "bg-brand-cyan-hover", ratio: "3,75:1", normalText: false, largeText: true },
  { hex: "#007A8C", swatchClassName: "bg-brand-cyan-text", ratio: "5,05:1", normalText: true, largeText: true },
  { hex: "#5F7285", swatchClassName: "bg-brand-steel", ratio: "4,96:1", normalText: true, largeText: true },
  { hex: "#D81B60", swatchClassName: "bg-brand-magenta", ratio: "4,95:1", normalText: true, largeText: true },
];

export default function StylesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-8">
      <h1 className="font-display text-3xl font-bold">Sistema de diseño</h1>
      <p className="mt-2 text-brand-steel">
        Página interna de verificación. No está enlazada desde el sitio.
      </p>

      <section className="mt-12" aria-labelledby="colores">
        <h2 id="colores" className="font-display text-xl font-bold">
          Colores
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {colorTokens.map((token) => (
            <li key={token.className}>
              {/* El borde hace visible el Gris Bruma, casi idéntico al blanco. */}
              <div
                className={`${token.className} h-20 rounded-lg border border-brand-ink/10`}
              />
              <p className="mt-2 font-bold">{token.name}</p>
              <p className="text-sm text-brand-steel">
                <code>{token.className}</code>
              </p>
              <p className="text-sm text-brand-steel">{token.hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="tipografia">
        <h2 id="tipografia" className="font-display text-xl font-bold">
          Tipografía
        </h2>
        {/* Los ejemplos son <p>, no <h1>/<h2>: la página debe tener un solo h1
            y una jerarquía de encabezados sin saltos. */}
        <ul className="mt-6 space-y-8">
          {typeSamples.map((sample) => (
            <li key={sample.label} className="border-t border-brand-ink/10 pt-4">
              <p className="text-sm text-brand-steel">
                {sample.label} · <code>{sample.className}</code>
              </p>
              <p className={`mt-2 ${sample.className}`}>{sample.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="contraste">
        <h2 id="contraste" className="font-display text-xl font-bold">
          Contraste
        </h2>
        <p className="mt-2 text-brand-steel">
          Medido según WCAG AA: 4,5:1 para texto normal y 3:1 para texto
          grande.
        </p>
        {/* La tabla puede ser más ancha que la pantalla en móvil: el
            contenedor hace scroll horizontal en lugar de romper la página. */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-ink/10">
                <th scope="col" className="py-2 pr-4 font-bold">Color</th>
                <th scope="col" className="py-2 pr-4 font-bold">Sobre blanco</th>
                <th scope="col" className="py-2 pr-4 font-bold">Texto normal</th>
                <th scope="col" className="py-2 font-bold">Texto grande</th>
              </tr>
            </thead>
            <tbody>
              {contrastRows.map((row) => (
                <tr key={row.hex} className="border-b border-brand-ink/10">
                  <th scope="row" className="py-2 pr-4 font-normal">
                    <span className="flex items-center gap-2">
                      <span
                        className={`${row.swatchClassName} h-4 w-4 shrink-0 rounded-sm`}
                        aria-hidden="true"
                      />
                      <code>{row.hex}</code>
                    </span>
                  </th>
                  <td className="py-2 pr-4">{row.ratio}</td>
                  <td className="py-2 pr-4">{row.normalText ? "Pasa" : "Falla"}</td>
                  <td className="py-2">{row.largeText ? "Pasa" : "Falla"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6">
          Para texto cian sobre fondo claro se usa siempre{" "}
          <code>text-brand-cyan-text</code>.
        </p>
        <div className="mt-6 rounded-lg bg-brand-cyan p-6 text-brand-ink">
          <p className="font-bold">Sobre cian se escribe en tinta (6,95:1).</p>
          <p className="mt-2">
            Nunca en blanco: el blanco sobre cian parece legible, pero solo
            llega a 2,42:1.
          </p>
        </div>
      </section>
    </div>
  );
}
