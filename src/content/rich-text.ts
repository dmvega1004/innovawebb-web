// Texto con negritas puntuales, sin meter Markdown ni HTML en el contenido.
// Un texto sin énfasis es un string normal; uno con énfasis es una lista de
// trozos, donde { strong } marca lo que va en negrita.
export type RichText = string | (string | { strong: string })[];
