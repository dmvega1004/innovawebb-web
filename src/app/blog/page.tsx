import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogFeed, blogIndex } from "@/content/blog";
import { whatsappMessages } from "@/content/whatsapp";
import { formatPostDate, getBlogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export async function generateMetadata(
  _props: PageProps<"/blog">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    ...(await pageMetadata(
      { title: "Blog | InnovaWebb", description: blogIndex.intro, path: "/blog" },
      parent,
    )),
    // <link rel="alternate">: así un lector de RSS encuentra el canal con solo
    // pegar la dirección del blog.
    alternates: { types: { "application/rss+xml": [{ url: blogFeed.path, title: blogFeed.title }] } },
  };
}

// Página de paso hacia los artículos: debe quedar por debajo de los 14.600
// bytes (AGENTS.md). Por eso cada entrada lleva solo fecha, título y
// descripción, sin imagen ni extracto.
export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8 md:py-20">
      <h1 className="font-display text-4xl font-bold">{blogIndex.title}</h1>
      <p className="mt-6 leading-relaxed">{blogIndex.intro}</p>

      <ul className="mt-12 border-t border-fg/10">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-fg/10 py-8">
            <article>
              <p className="font-display font-medium text-fg-muted">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold">
                <Link href={`/blog/${post.slug}`} className="hover:text-fg-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-4 leading-relaxed">{post.description}</p>
            </article>
          </li>
        ))}
      </ul>

      {/* <a> y no next/link: el canal es un XML, no una página de la app. */}
      <a
        href={blogFeed.path}
        className="mt-8 inline-flex font-display font-medium text-fg-accent underline underline-offset-4 hover:no-underline"
      >
        {blogIndex.rssLabel}
      </a>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/blog")])} />
      <WhatsAppButton message={whatsappMessages.blog} />
    </div>
  );
}
