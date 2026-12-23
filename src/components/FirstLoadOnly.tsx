"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

// No hay nada a lo que suscribirse: el valor solo depende de cómo nació el
// componente.
const subscribe = () => () => {};

// Pinta su contenido al abrir o recargar la página, pero no al llegar a ella
// navegando dentro del sitio.
//
// React ya sabe distinguir los dos casos. Al abrir o recargar, hidrata el HTML
// que mandó el servidor, y useSyncExternalStore devuelve el tercer argumento
// (true). Al navegar con un enlace o con el botón Atrás, el componente se crea
// en el navegador y devuelve el segundo (false).
//
// useState se queda con el valor del primer render: justo después de hidratar,
// useSyncExternalStore pasa a false, y sin él la entrada desaparecería a medias.
//
// No hay parpadeo: o el contenido ya viene en el HTML, o no llega a pintarse.
export function FirstLoadOnly({ children }: { children: ReactNode }) {
  const isHydrating = useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );
  const [isFirstLoad] = useState(isHydrating);

  return isFirstLoad ? children : null;
}
