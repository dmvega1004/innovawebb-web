import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogFeed, blogPostLabels } from "@/content/blog";
import { blogPostMessage } from "@/content/whatsapp";
import { formatPostDate, getBlogPost, getBlogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

// Un HTML por artículo, generado al compilar a partir de los archivos.
export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(
  { params }: PageProps<"/blog/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }
  const metadata = await pageMetadata(
    {
      title: `${post.title} | InnovaWebb`,
      description: post.description,
      path: `/blog/${post.slug}`,
    },
    parent,
  );
  return {
    ...metadata,
    // type article en vez de website: le dice a quien comparte que es una
    // entrada con fecha, no una página fija del sitio.
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.date },
    alternates: { types: { "application/rss+xml": [{ url: blogFeed.path, title: blogFeed.title }] } },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  // El .mdx se compiló a un componente de React en el build; aquí solo se
  // importa el que corresponde a la URL. Es un Server Component: llega como
  // HTML, sin JavaScript propio.
  const { default: PostContent } = await import(`@blog/${slug}.mdx`);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8 md:py-20">
      <header>
        <p className="font-display font-medium text-fg-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight">{post.title}</h1>
      </header>
      <div className="mt-10">
        <PostContent />
      </div>
      <Link
        href="/blog"
        className="mt-12 inline-flex font-display font-medium text-fg-accent underline underline-offset-4 hover:no-underline"
      >
        ← {blogPostLabels.back}
      </Link>
      <JsonLd
        data={breadcrumbJsonLd([getNavLink("/blog"), { href: `/blog/${post.slug}`, label: post.title }])}
      />
      <JsonLd data={blogPostingJsonLd(post)} />
      <WhatsAppButton message={blogPostMessage(post.title)} />
    </article>
  );
}
