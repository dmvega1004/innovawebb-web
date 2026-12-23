"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 900;

// Una cifra que se cuenta sola, de 0 a su valor, al entrar en pantalla.
// Recibe el texto completo («17 días») y anima solo el número del principio;
// el resto se queda fijo.
//
// El servidor pinta siempre el valor final: es lo que leen Google, los
// lectores de pantalla y quien no tiene JavaScript. La cuenta es un adorno
// que se pone encima, nunca la fuente del dato.
export function CountUp({ value }: { value: string }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const match = /^(\d+)(.*)$/.exec(value);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;
    const target = Number(element.textContent);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Si la cifra ya se ve al cargar (en escritorio suele pasar), no se toca:
    // ver «97» y que de pronto salte a «0» sería peor que no animar.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    // Se escribe directamente en el DOM y no con useState: React pintó el
    // número una vez y no vuelve a renderizar este componente, así que no hay
    // nada que se le desincronice. Con estado serían 54 renders en 900 ms
    // para cambiar dos caracteres.
    //
    // En Poppins cada cifra tiene su ancho (el 1 es más estrecho que el 0) y no
    // trae cifras de ancho fijo: sin reservar el sitio, «días» bailaría durante
    // la cuenta. Se mide el número final antes de ponerlo en 0 y se fija ese
    // ancho solo mientras cuenta.
    element.style.width = `${element.getBoundingClientRect().width}px`;
    element.textContent = "0";
    let frameId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // Una sola vez: al volver a subir y bajar, la cifra ya está puesta.
        observer.disconnect();
        const startTime = performance.now();

        // Función flecha y no `function`: una declaración `function` se eleva
        // al principio del ámbito, y TypeScript deja de saber que element ya
        // se comprobó que no es null.
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / DURATION_MS, 1);
          // ease-out cúbico: arranca rápido y frena al llegar.
          const eased = 1 - (1 - progress) ** 3;
          element.textContent = String(Math.round(target * eased));
          if (progress < 1) frameId = requestAnimationFrame(tick);
          else element.style.width = "";
        };
        frameId = requestAnimationFrame(tick);
      },
      // Cuenta cuando se ve más de la mitad, no en cuanto asoma un píxel.
      { threshold: 0.6 },
    );
    observer.observe(element);

    // Al desmontar se deja el valor real, pase lo que pase con la cuenta.
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      element.textContent = String(target);
      element.style.width = "";
    };
  }, []);

  if (!match) return value;
  const [, number, suffix] = match;

  // Sin ancho ni alineación en el HTML: la cifra empieza en el mismo borde que
  // su etiqueta. inline-block es lo que permite fijarle el ancho al contar.
  return (
    <>
      <span ref={numberRef} className="inline-block">
        {number}
      </span>
      {suffix}
    </>
  );
}
