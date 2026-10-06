import type { RichText } from "@/content/rich-text";

type RichTextContentProps = {
  text: RichText;
};

export function RichTextContent({ text }: RichTextContentProps) {
  if (typeof text === "string") {
    return text;
  }

  // El índice sirve de key: los trozos son fijos y nunca se reordenan.
  return text.map((part, index) =>
    typeof part === "string" ? part : <strong key={index}>{part.strong}</strong>,
  );
}
