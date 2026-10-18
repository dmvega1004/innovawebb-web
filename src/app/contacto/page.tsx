import type { ResolvingMetadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { contactPage } from "@/content/contacto";
import { pageMetadata } from "@/lib/metadata";
import { getNavLink } from "@/lib/navigation";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateMetadata(_props: PageProps<"/contacto">, parent: ResolvingMetadata) {
  return pageMetadata({ ...contactPage.metadata, path: "/contacto" }, parent);
}

export default function ContactPage() {
  const { hero, channels, nextSteps } = contactPage;

  // Tres tamaños: text-5xl en el h1, text-3xl en los h2 y text-lg en el resto.
  // La página no tiene que convencer: quien llega ya decidió escribir. Por eso
  // el formulario va primero y los demás canales, al lado.
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-20">
      <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
        {hero.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">{hero.intro}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <ContactForm />

        <aside aria-labelledby="otros-canales" className="space-y-10">
          <section>
            <h2 id="otros-canales" className="font-display text-3xl font-bold">
              {channels.title}
            </h2>
            <dl className="mt-6 space-y-4 text-lg">
              {channels.items.map((channel) => (
                <div key={channel.label}>
                  <dt className="text-fg-muted">{channel.label}</dt>
                  <dd className="font-bold">
                    {/* Enlaces externos (wa.me, mailto): <a>, no next/link. */}
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="break-words text-fg-accent underline decoration-brand-cyan decoration-2 underline-offset-4 hover:text-fg"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      channel.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="despues" className="rounded-lg bg-surface-muted p-6">
            <h2 id="despues" className="font-display text-3xl font-bold">
              {nextSteps.title}
            </h2>
            <ol className="mt-6 space-y-4 text-lg leading-relaxed">
              {nextSteps.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  {/* Tinta sobre cian (6,95:1), nunca blanco sobre cian. */}
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-cyan font-display text-lg font-bold text-brand-ink"
                  >
                    {index + 1}
                  </span>
                  <p>
                    <strong>{step.title}</strong> {step.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-fg/10 pt-6 text-lg leading-relaxed">
              {nextSteps.closing}
            </p>
          </section>
        </aside>
      </div>
      <JsonLd data={breadcrumbJsonLd([getNavLink("/contacto")])} />
    </div>
  );
}
