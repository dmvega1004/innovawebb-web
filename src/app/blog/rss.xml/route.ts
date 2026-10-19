import { blogFeed, blogIndex } from "@/content/blog";
import { getBlogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

// Canal RSS del blog, generado de los mismos archivos que el listado.
// Lleva título y descripción de cada artículo, no el texto completo: el lector
// de RSS avisa y el artículo se lee en el sitio.
//
// force-static: los GET de un route handler no se guardan por defecto. Así se
// genera una vez al compilar, como las páginas, en vez de en cada visita.
export const dynamic = "force-static";

// &, < y > romperían el XML si aparecieran en un título.
function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const items = getBlogPosts()
    .map((post) => {
      const url = `${siteUrl}/blog/${post.slug}`;
      // RSS exige la fecha en el formato de los correos (RFC 822).
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("");

  // atom:link apunta al propio canal: lo piden los validadores de RSS.
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${blogFeed.title}</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(blogIndex.intro)}</description>
    <language>es-CO</language>
    <atom:link href="${siteUrl}${blogFeed.path}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
