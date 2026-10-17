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
  { name: "Gris Acero Claro", className: "bg-brand-steel-light", hex: "#95A4B3" },
  { name: "Gris Bruma", className: "bg-brand-mist", hex: "#F4F8FA" },
  { name: "Rojo Error", className: "bg-error", hex: "#B91C1C" },
  { name: "Rojo Error Claro", className: "bg-error-light", hex: "#ED8686" },
];

type SemanticToken = {
  name: string;
  className: string;
  role: string;
  light: string;
  dark: string;
};

// La muestra usa el token, no la paleta: cambia con el tema del equipo. Es la
// prueba de que el cambio ocurre en globals.css y no en los componentes.
const semanticTokens: SemanticToken[] = [
  { name: "surface", className: "bg-surface", role: "Fondo de página", light: "Blanco", dark: "Azul Tinta" },
  { name: "surface-muted", className: "bg-surface-muted", role: "Secciones y tarjetas atenuadas", light: "Gris Bruma", dark: "Tinta Suave" },
  { name: "surface-inverse", className: "bg-surface-inverse", role: "Pie y bandas de contraste", light: "Azul Tinta", dark: "Tinta Suave" },
  { name: "surface-inverse-raised", className: "bg-surface-inverse-raised", role: "Tarjetas dentro de una banda", light: "Tinta Suave", dark: "Azul Tinta" },
  { name: "fg", className: "bg-fg", role: "Texto principal", light: "Azul Tinta", dark: "Blanco" },
  { name: "fg-muted", className: "bg-fg-muted", role: "Texto secundario, bordes de campo", light: "Gris Acero", dark: "Gris Acero Claro" },
  { name: "fg-accent", className: "bg-fg-accent", role: "Enlaces y texto en cian", light: "Cian Texto", dark: "Cian InnovaWebb" },
  { name: "focus", className: "bg-focus", role: "Indicador de foco", light: "Cian Texto", dark: "Cian InnovaWebb" },
  { name: "danger", className: "bg-danger", role: "Errores de formulario", light: "Rojo Error", dark: "Rojo Error Claro" },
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
    className: "font-display text-xl font-medium text-fg-muted",
    text: "Sitios rápidos, construidos en Next.js y desplegados en Vercel.",
  },
  {
    label: "Etiqueta en mayúsculas",
    className:
      "font-display text-sm font-medium uppercase tracking-widest text-fg-muted",
    text: "Desarrollo web & IA",
  },
  {
    label: "Texto corrido",
    className: "font-sans text-base leading-relaxed",
    text: "Te escribo yo, no un bot. Revisamos tu sitio actual, medimos cuánto tarda en cargar y te decimos qué se puede mejorar con el presupuesto que tienes.",
  },
  {
    label: "Cifra destacada",
    // fg-accent y no el cian de marca: sobre blanco, el cian de marca da
    // 2,42:1 y falla incluso como texto grande. fg-accent da 5,05:1 en claro
    // (Cian Texto) y 6,95:1 en oscuro (cian de marca).
    className: "font-display text-5xl font-bold text-fg-accent",
    text: "1.4 s",
  },
];

type ContrastRow = {
  name: string;
  hex: string;
  swatchClassName: string;
  // Contraste sobre cada una de las dos superficies del tema.
  ratios: [number, number];
  use: string;
};

type ContrastTheme = {
  id: string;
  title: string;
  surfaces: [string, string];
  // Clases de paleta, no tokens: cada tabla se pinta sobre su fondo real
  // aunque el equipo esté en el otro tema.
  panelClassName: string;
  mutedClassName: string;
  borderClassName: string;
  rows: ContrastRow[];
};

const NORMAL_TEXT_MIN = 4.5;
const LARGE_TEXT_MIN = 3;

// Valores medidos, no calculados aquí: si cambia un color, hay que volver a
// medirlo. Lo que sí se deriva es si pasa, del peor de los dos valores.
const contrastThemes: ContrastTheme[] = [
  {
    id: "contraste-claro",
    title: "Tema claro",
    surfaces: ["Blanco", "Gris Bruma"],
    panelClassName: "bg-white text-brand-ink",
    mutedClassName: "text-brand-steel",
    borderClassName: "border-brand-ink/10",
    rows: [
      { name: "Azul Tinta", hex: "#0B1F2E", swatchClassName: "bg-brand-ink", ratios: [16.8, 15.73], use: "fg" },
      { name: "Rojo Error", hex: "#B91C1C", swatchClassName: "bg-error", ratios: [6.47, 6.06], use: "danger" },
      { name: "Cian Texto", hex: "#007A8C", swatchClassName: "bg-brand-cyan-text", ratios: [5.05, 4.72], use: "fg-accent, focus" },
      { name: "Gris Acero", hex: "#5F7285", swatchClassName: "bg-brand-steel", ratios: [4.96, 4.64], use: "fg-muted" },
      { name: "Magenta Acción", hex: "#D81B60", swatchClassName: "bg-brand-magenta", ratios: [4.95, 4.63], use: "Solo fondo de botón" },
      { name: "Cian Interacción", hex: "#0091A6", swatchClassName: "bg-brand-cyan-hover", ratios: [3.75, 3.51], use: "Hover; texto solo grande" },
      { name: "Gris Acero Claro", hex: "#95A4B3", swatchClassName: "bg-brand-steel-light", ratios: [2.55, 2.39], use: "Solo tema oscuro" },
      { name: "Rojo Error Claro", hex: "#ED8686", swatchClassName: "bg-error-light", ratios: [2.51, 2.35], use: "Solo tema oscuro" },
      { name: "Cian InnovaWebb", hex: "#00B7D0", swatchClassName: "bg-brand-cyan", ratios: [2.42, 2.26], use: "Nunca texto" },
    ],
  },
  {
    id: "contraste-oscuro",
    title: "Tema oscuro",
    surfaces: ["Azul Tinta", "Tinta Suave"],
    panelClassName: "bg-brand-ink text-white",
    mutedClassName: "text-brand-steel-light",
    borderClassName: "border-white/10",
    rows: [
      { name: "Blanco", hex: "#FFFFFF", swatchClassName: "bg-white", ratios: [16.8, 12.79], use: "fg" },
      { name: "Gris Bruma", hex: "#F4F8FA", swatchClassName: "bg-brand-mist", ratios: [15.73, 11.97], use: "Texto en bandas y pie" },
      { name: "Cian InnovaWebb", hex: "#00B7D0", swatchClassName: "bg-brand-cyan", ratios: [6.95, 5.29], use: "fg-accent, focus" },
      { name: "Rojo Error Claro", hex: "#ED8686", swatchClassName: "bg-error-light", ratios: [6.69, 5.09], use: "danger" },
      { name: "Gris Acero Claro", hex: "#95A4B3", swatchClassName: "bg-brand-steel-light", ratios: [6.59, 5.02], use: "fg-muted" },
      { name: "Cian Interacción", hex: "#0091A6", swatchClassName: "bg-brand-cyan-hover", ratios: [4.48, 3.41], use: "Hover; texto solo grande" },
      { name: "Magenta Acción", hex: "#D81B60", swatchClassName: "bg-brand-magenta", ratios: [3.4, 2.59], use: "Solo fondo de botón" },
      { name: "Gris Acero", hex: "#5F7285", swatchClassName: "bg-brand-steel", ratios: [3.39, 2.58], use: "Nunca texto" },
      { name: "Cian Texto", hex: "#007A8C", swatchClassName: "bg-brand-cyan-text", ratios: [3.33, 2.53], use: "Nunca texto" },
      { name: "Rojo Error", hex: "#B91C1C", swatchClassName: "bg-error", ratios: [2.6, 1.98], use: "Nunca texto" },
    ],
  },
];

function formatRatio(ratio: number): string {
  return `${ratio.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}:1`;
}

export default function StylesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-8">
      <h1 className="font-display text-3xl font-bold">Sistema de diseño</h1>
      <p className="mt-2 text-fg-muted">
        Página interna de verificación. No está enlazada desde el sitio.
      </p>

      <section className="mt-12" aria-labelledby="colores">
        <h2 id="colores" className="font-display text-xl font-bold">
          Paleta
        </h2>
        <p className="mt-2 text-fg-muted">
          Los valores de origen. Los componentes no los usan directamente: usan
          los tokens semánticos de más abajo.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {colorTokens.map((token) => (
            <li key={token.className}>
              {/* El borde hace visible el Gris Bruma, casi idéntico al blanco. */}
              <div
                className={`${token.className} h-20 rounded-lg border border-fg/10`}
              />
              <p className="mt-2 font-bold">{token.name}</p>
              <p className="text-sm text-fg-muted">
                <code>{token.className}</code>
              </p>
              <p className="text-sm text-fg-muted">{token.hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="tokens">
        <h2 id="tokens" className="font-display text-xl font-bold">
          Tokens semánticos
        </h2>
        <p className="mt-2 text-fg-muted">
          Cada muestra se pinta con el token, así que enseña el valor del tema
          que tiene activo este equipo.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-fg/10">
                <th scope="col" className="py-2 pr-4 font-bold">Token</th>
                <th scope="col" className="py-2 pr-4 font-bold">Papel</th>
                <th scope="col" className="py-2 pr-4 font-bold">Claro</th>
                <th scope="col" className="py-2 font-bold">Oscuro</th>
              </tr>
            </thead>
            <tbody>
              {semanticTokens.map((token) => (
                <tr key={token.name} className="border-b border-fg/10">
                  <th scope="row" className="py-2 pr-4 font-normal">
                    <span className="flex items-center gap-2">
                      <span
                        className={`${token.className} h-6 w-6 shrink-0 rounded-sm border border-fg/10`}
                        aria-hidden="true"
                      />
                      <code>{token.name}</code>
                    </span>
                  </th>
                  <td className="py-2 pr-4">{token.role}</td>
                  <td className="py-2 pr-4">{token.light}</td>
                  <td className="py-2">{token.dark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="tipografia">
        <h2 id="tipografia" className="font-display text-xl font-bold">
          Tipografía
        </h2>
        {/* Los ejemplos son <p>, no <h1>/<h2>: la página debe tener un solo h1
            y una jerarquía de encabezados sin saltos. */}
        <ul className="mt-6 space-y-8">
          {typeSamples.map((sample) => (
            <li key={sample.label} className="border-t border-fg/10 pt-4">
              <p className="text-sm text-fg-muted">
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
        <p className="mt-2 text-fg-muted">
          Medido según WCAG AA: 4,5:1 para texto normal y 3:1 para texto
          grande. Cada tema tiene dos superficies y un color pasa solo si pasa
          sobre las dos. Las dos tablas se ven siempre sobre su fondo real,
          tenga el equipo el tema que tenga.
        </p>

        {contrastThemes.map((theme) => (
          // El borde marca el panel cuando coincide con el fondo de la página:
          // la tabla clara en un equipo en claro, la oscura en uno en oscuro.
          <div
            key={theme.id}
            className={`mt-8 rounded-lg border border-fg/10 p-4 sm:p-6 ${theme.panelClassName}`}
          >
            <h3 id={theme.id} className="font-display text-lg font-bold">
              {theme.title}
            </h3>
            {/* La tabla puede ser más ancha que la pantalla en móvil: el
                contenedor hace scroll horizontal en lugar de romper la página. */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left" aria-labelledby={theme.id}>
                <thead>
                  <tr className={`border-b ${theme.borderClassName}`}>
                    <th scope="col" className="py-2 pr-4 font-bold">Color</th>
                    <th scope="col" className="py-2 pr-4 font-bold">Sobre {theme.surfaces[0]}</th>
                    <th scope="col" className="py-2 pr-4 font-bold">Sobre {theme.surfaces[1]}</th>
                    <th scope="col" className="py-2 pr-4 font-bold">Texto normal</th>
                    <th scope="col" className="py-2 pr-4 font-bold">Texto grande</th>
                    <th scope="col" className="py-2 font-bold">Uso</th>
                  </tr>
                </thead>
                <tbody>
                  {theme.rows.map((row) => {
                    const worst = Math.min(...row.ratios);
                    return (
                      <tr key={row.hex} className={`border-b ${theme.borderClassName}`}>
                        <th scope="row" className="py-2 pr-4 font-normal">
                          <span className="flex items-center gap-2">
                            <span
                              className={`${row.swatchClassName} h-4 w-4 shrink-0 rounded-sm`}
                              aria-hidden="true"
                            />
                            <span>
                              {row.name}{" "}
                              <code className={`text-sm ${theme.mutedClassName}`}>{row.hex}</code>
                            </span>
                          </span>
                        </th>
                        <td className="py-2 pr-4">{formatRatio(row.ratios[0])}</td>
                        <td className="py-2 pr-4">{formatRatio(row.ratios[1])}</td>
                        <td className="py-2 pr-4">{worst >= NORMAL_TEXT_MIN ? "Pasa" : "Falla"}</td>
                        <td className="py-2 pr-4">{worst >= LARGE_TEXT_MIN ? "Pasa" : "Falla"}</td>
                        <td className="py-2">{row.use}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <p className="mt-6">
          El botón magenta no depende del tema: el texto blanco sobre Magenta
          Acción da 4,95:1 en los dos. Como texto, el magenta no se usa nunca.
        </p>
        <p className="mt-4">
          Para texto cian se usa siempre <code>text-fg-accent</code>: Cian
          Texto en claro y el cian de marca en oscuro.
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
