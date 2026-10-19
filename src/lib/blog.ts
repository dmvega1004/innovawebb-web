import fs from "node:fs";
import path from "node:path";
import * as z from "zod";

// Lee los artículos de content/blog. El listado, el sitemap y el RSS salen de
// aquí, así que publicar un artículo es añadir un archivo .mdx a esa carpeta:
// no hay ninguna lista escrita a mano que actualizar.
//
// Solo se ejecuta en el servidor y al compilar: usa el sistema de archivos.

const postsDirectory = path.join(process.cwd(), "content", "blog");

// Si a un artículo le falta un dato o lo tiene mal escrito, el build falla
// diciendo cuál. Es mejor que publicar una fecha vacía o un título undefined.
const frontmatterSchema = z.object({
  title: z.string().min(1),
  // 160 caracteres es lo que Google muestra de una descripción sin cortarla.
  description: z.string().min(1).max(160),
  date: z.iso.date(),
});

export type BlogPost = z.infer<typeof frontmatterSchema> & {
  // El nombre del archivo sin extensión es la URL: /blog/<slug>.
  slug: string;
};

// El frontmatter son líneas «clave: "valor"» entre dos ---. Con tres campos de
// texto plano basta esto; un analizador de YAML completo sería un paquete más
// para resolver casos (listas, anidados, multilínea) que aquí no existen.
function parseFrontmatter(source: string, fileName: string): Record<string, string> {
  const block = source.match(/^---\n([\s\S]*?)\n---/);
  if (!block) {
    throw new Error(`${fileName} no empieza con un bloque de frontmatter (---)`);
  }

  const fields: Record<string, string> = {};
  for (const line of block[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^"(.*)"$/, "$1");
    fields[key] = value;
  }
  return fields;
}

// Más reciente primero. Las fechas ISO (2026-10-19) se ordenan bien como texto.
export function getBlogPosts(): BlogPost[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
      const result = frontmatterSchema.safeParse(parseFrontmatter(source, fileName));
      if (!result.success) {
        throw new Error(`Frontmatter inválido en ${fileName}: ${result.error.message}`);
      }
      return { ...result.data, slug: fileName.replace(/\.mdx$/, "") };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}

// «19 de octubre de 2026». En UTC para que la fecha no retroceda un día al
// formatearse en un servidor con otra zona horaria.
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
