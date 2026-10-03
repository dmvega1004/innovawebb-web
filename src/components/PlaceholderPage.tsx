type PlaceholderPageProps = {
  title: string;
  pendingItems: string[];
};

// Esqueleto común de las páginas que aún no tienen contenido. Cuando una página
// tenga su contenido real, deja de usar este componente.
export function PlaceholderPage({ title, pendingItems }: PlaceholderPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="mt-4 text-brand-steel">Esta página está en construcción.</p>
      <ul className="mt-6 space-y-2">
        {pendingItems.map((item) => (
          <li key={item}>
            <code>[PENDIENTE: {item}]</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
