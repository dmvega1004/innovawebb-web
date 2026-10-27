import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El artículo del sistema de diseño se publicó con la fecha en la URL,
  // porque el slug sale del nombre del archivo y ese llevaba el prefijo
  // 2026-10-03. Google ya tenía indexada la URL vieja, así que al
  // renombrarlo hay que redirigir: un 308 le dice que se mudó para
  // siempre y traslada al destino lo que la página tenía ganado.
  // Esta redirección no se quita nunca: puede haber enlaces externos,
  // marcadores o lectores de RSS apuntando ahí.
  async redirects() {
    return [
      {
        source: "/blog/2026-10-03-sistema-de-diseno-y-contraste",
        destination: "/blog/sistema-de-diseno-y-contraste",
        permanent: true,
      },
    ];
  },
};

// Los artículos del blog (content/blog/*.mdx) se compilan a componentes de
// React en el build, igual que un .tsx. Los plugins van como texto y no
// importados: Turbopack está escrito en Rust y no puede recibir funciones de
// JavaScript, solo nombres de paquete y opciones serializables.
//
// - remark-gfm: tablas. El MDX de serie no las entiende.
// - remark-frontmatter: reconoce el bloque --- del principio y lo saca del
//   artículo. Sin él se pintaría como texto. Los datos los lee src/lib/blog.ts.
// - rehype-highlight: colorea el código al compilar, con clases hljs-* que
//   pinta globals.css. Cero JavaScript para el visitante.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm", "remark-frontmatter"],
    rehypePlugins: ["rehype-highlight"],
  },
});

export default withMDX(nextConfig);