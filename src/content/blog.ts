// Textos del blog que no pertenecen a ningún artículo. Los artículos viven en
// content/blog como MDX, cada uno con su título, descripción y fecha.

export const blogIndex = {
  title: "Lo que aprendemos construyendo.",
  // También es la descripción de la página y del canal RSS: menos de 160
  // caracteres para que Google no la corte.
  intro:
    "Notas técnicas de lo que medimos, rompemos y arreglamos, en los proyectos y en este mismo sitio. Con las cifras reales.",
  rssLabel: "Suscríbete por RSS",
};

export const blogPostLabels = {
  back: "Todos los artículos",
};

export const blogFeed = {
  title: "Blog de InnovaWebb",
  path: "/blog/rss.xml",
};
