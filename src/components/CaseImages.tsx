import Image from "next/image";
import type { CaseImage } from "@/content/casos";
import { isPortrait } from "@/lib/image-orientation";

type CaseImagesProps = {
  images: CaseImage[];
};

// Las capturas de escritorio van en cuadrícula de dos columnas; las de celular,
// en una fila de pantallas de 240 px. Una captura de móvil a todo el ancho
// ocuparía varias pantallas de alto. Las verticales van siempre después de las
// horizontales.
export function CaseImages({ images }: CaseImagesProps) {
  const landscape = images.filter((image) => !isPortrait(image));
  const portrait = images.filter(isPortrait);
  const isSingle = landscape.length === 1;

  return (
    <div className="mt-10 space-y-10">
      {landscape.length > 0 && (
        <ul className={isSingle ? "max-w-3xl" : "grid gap-6 md:grid-cols-2"}>
          {landscape.map((image, index) => {
            // Con un número impar, la última va centrada en vez de dejar un hueco.
            const isOddLast =
              !isSingle && landscape.length % 2 === 1 && index === landscape.length - 1;
            return (
              <li
                key={image.src}
                className={isOddLast ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : undefined}
              >
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes={isSingle ? "(min-width: 768px) 768px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="h-auto w-full rounded-lg border border-fg/10"
                />
              </li>
            );
          })}
        </ul>
      )}
      {portrait.length > 0 && (
        <ul className="flex flex-wrap justify-center gap-8">
          {portrait.map((image) => (
            <li key={image.src} className="w-full max-w-60">
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                sizes="240px"
                className="h-auto w-full rounded-xl border border-fg/10"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
