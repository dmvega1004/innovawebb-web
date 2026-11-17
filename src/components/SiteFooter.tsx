import Image from "next/image";
import Link from "next/link";
import { contactEmail, contactPhone, legalCity, whatsappUrl } from "@/content/contacto";
import { legalName, taxId } from "@/content/legal";
import { mainNavLinks } from "@/lib/navigation";

// El pie es oscuro en los dos temas, así que el foco usa siempre el cian de
// marca (6,95:1 sobre tinta, 5,29:1 sobre Tinta Suave) en vez del token global.
const footerLinkClass =
  "text-brand-mist hover:text-white hover:underline focus-visible:outline-brand-cyan";

export function SiteFooter() {
  // Las páginas se generan al compilar, así que el año se fija en cada despliegue.
  const currentYear = new Date().getFullYear();

  return (
    // El filete superior separa el pie de una sección del mismo color: en
    // claro pasa tras las bandas tinta de /proceso y /nosotros; en oscuro, tras
    // los cierres en surface-muted, que también son Tinta Suave.
    <footer className="border-t border-white/10 bg-surface-inverse text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <Image
            src="/logo-horizontal-negativo.svg"
            alt="InnovaWebb"
            width={213}
            height={28}
          />
          <p className="mt-4 text-brand-mist">Tecnología que se ve en tu web.</p>
        </div>

        <nav aria-labelledby="footer-nav-title">
          <h2
            id="footer-nav-title"
            className="font-display text-sm font-medium uppercase tracking-widest"
          >
            Navegación
          </h2>
          <ul className="mt-4 space-y-2">
            {mainNavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-medium uppercase tracking-widest">
            Contacto
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              {/* Enlaces externos: <a>, porque next/link es solo para rutas internas. */}
              <a href={whatsappUrl} className={footerLinkClass}>
                WhatsApp: {contactPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`} className={footerLinkClass}>
                {contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* pb-24 deja sitio al botón flotante de WhatsApp para que, al llegar al
          final, no tape los datos legales ni la política de privacidad. Desde
          xl el contenido ya no llega a la esquina y vuelve el padding normal.
          En /contacto no hay botón y el hueco sobra, pero es solo espacio. */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pt-6 pb-24 text-sm text-brand-mist sm:flex-row sm:justify-between sm:px-8 xl:pb-6">
          {/* Datos legales sin dirección: el domicilio es particular. */}
          <div>
            <p>© {currentYear} InnovaWebb</p>
            <p className="mt-1">
              {legalName} · NIT {taxId} · {legalCity}
            </p>
          </div>
          <Link href="/privacidad" className={footerLinkClass}>
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
