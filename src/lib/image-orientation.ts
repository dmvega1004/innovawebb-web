type ImageSize = { width: number; height: number };

// Las capturas de celular son verticales y las de escritorio horizontales. La
// plantilla elige el diseño según la proporción de la imagen, no según el caso.
export function isPortrait(image: ImageSize): boolean {
  return image.height > image.width;
}
