import { whatsappUrlWithText } from "@/content/contacto";
import { whatsappButtonLabel } from "@/content/whatsapp";

type WhatsAppButtonProps = {
  // Cada página pasa el suyo: un layout no conoce la ruta, y usePathname()
  // obligaría a convertir esto en componente de cliente.
  message: string;
};

// Un enlace y un SVG: sin JavaScript ni widgets de terceros, para no tocar el
// LCP. Al ser fixed, da igual en qué parte de la página se renderice.
//
// Contraste medido: glifo tinta sobre verde 8,47:1. El anillo tinta separa el
// botón de un fondo claro (16,80:1 sobre blanco), donde el verde solo da
// 1,98:1; sobre fondo oscuro el anillo se funde, pero el borde verde/tinta
// sigue ahí con 8,47:1. Por eso no hace falta dark:. El hover oscurece el
// verde hasta #21BE5C y la tinta encima baja a 6,87:1, que sigue pasando.
//
// max() con env(safe-area-inset-*) lo aparta de la barra de inicio y de la
// muesca del celular cuando el navegador las informa; si no, deja 1rem a la
// derecha y 5rem abajo.
//
// Los 5rem de abajo son temporales: el plan gratuito de Netlify pone su sello
// «Powered by Netlify» en esa esquina y con 1rem tapaba el botón. Al volver a
// Vercel, el mínimo inferior regresa a 1rem.
export function WhatsAppButton({ message }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrlWithText(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappButtonLabel}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(5rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full border-2 border-brand-ink bg-whatsapp text-brand-ink hover:brightness-90 print:hidden"
    >
      {/* Glifo de WhatsApp, de Simple Icons (dominio público). */}
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    </a>
  );
}
