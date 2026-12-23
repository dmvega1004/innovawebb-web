"use client";

import { useEffect, useRef } from "react";

// Red de nodos decorativa del encabezado de la portada. Es el único efecto con
// JavaScript del encabezado, y por eso está hecho a mano sobre un <canvas> 2D:
// una librería de partículas pesaría más que todo el HTML de la página.

// pushX y pushY son el empujón de un toque: se suman a la velocidad propia
// del nodo y se apagan solos, así el nodo vuelve a su deriva sin saltos.
type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  pushX: number;
  pushY: number;
  radius: number;
};

type Touch = { x: number; y: number; time: number };

// Valores probados sobre la portada real en los dos temas.
const AREA_PER_NODE = 8500; // px² por nodo
const MIN_NODES = 24;
const BAND_AREA_PER_NODE = 4000; // px² por nodo
const BAND_MIN_NODES = 30;
const WIDE_QUERY = "(min-width: 1024px)";
const MAX_NODES = 110;
const MIN_RADIUS = 1.8;
const MAX_RADIUS = 3.4;
const LINK_DISTANCE = 150;
const CURSOR_DISTANCE = 180;
const SPEED = 15; // px por segundo
const MAX_PIXEL_RATIO = 2;
// Interacción táctil: radio del toque, cuánto dura su rastro y con qué fuerza
// aparta a los nodos. El empujón pierde el 95 % de su fuerza en un segundo.
const TOUCH_RADIUS = 120;
const TOUCH_FADE_MS = 800;
const TOUCH_PUSH = 60; // px por segundo, en el centro del toque
const PUSH_DECAY = 3; // por segundo

// El tema oscuro pide un poco más de opacidad: el cian sobre tinta se apaga
// antes que Cian Texto sobre blanco.
const OPACITY = {
  light: { line: 0.55, node: 0.75 },
  dark: { line: 0.6, node: 0.9 },
};

function createNodes(width: number, height: number): Node[] {
  const isBand = !window.matchMedia(WIDE_QUERY).matches;
  const areaPerNode = isBand ? BAND_AREA_PER_NODE : AREA_PER_NODE;
  const minNodes = isBand ? BAND_MIN_NODES : MIN_NODES;
  // Math.max impone el mínimo y Math.min el tope: el área decide entre los dos.
  const count = Math.round(
    Math.min(MAX_NODES, Math.max(minNodes, (width * height) / areaPerNode)),
  );
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * SPEED,
      vy: Math.sin(angle) * SPEED,
      pushX: 0,
      pushY: 0,
      radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
    };
  });
}

export function NodeNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Todo vive dentro de un solo efecto, sin estado de React: la animación
  // cambia 60 veces por segundo y pasar eso por React volvería a renderizar
  // el componente en cada fotograma sin ninguna necesidad.
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Solo un ratón o un trackpad tienen un cursor que flota sobre la página.
    // En una pantalla táctil el «cursor» sería el último toque, y una línea
    // pegada al dedo después de soltarlo parece un fallo.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let color = "";
    let opacity = OPACITY.light;
    let cursor: { x: number; y: number } | null = null;
    let touches: Touch[] = [];
    let frameId = 0;
    let lastTime = 0;
    let isVisible = false;
    let hasStarted = false;

    // El color sale del token semántico, no de la paleta: Cian Texto en claro
    // y cian de marca en oscuro. getPropertyValue devuelve el valor ya
    // resuelto, así que la red sigue al tema sin un solo color escrito aquí.
    function readTheme() {
      color = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-fg-accent")
        .trim();
      opacity = darkQuery.matches ? OPACITY.dark : OPACITY.light;
    }

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = color;
      context.fillStyle = color;
      context.lineWidth = 1;

      // Cada pareja se mide una sola vez (j empieza en i + 1). Se compara el
      // cuadrado de la distancia para no calcular una raíz por pareja que
      // luego se descarta.
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared > LINK_DISTANCE * LINK_DISTANCE) continue;
          // Más opaca cuanto más cerca: así la red se lee como grupos y no
          // como una maraña uniforme.
          context.globalAlpha = opacity.line * (1 - Math.sqrt(distanceSquared) / LINK_DISTANCE);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      if (cursor) {
        for (const node of nodes) {
          const distance = Math.hypot(node.x - cursor.x, node.y - cursor.y);
          if (distance > CURSOR_DISTANCE) continue;
          context.globalAlpha = opacity.line * (1 - distance / CURSOR_DISTANCE);
          context.beginPath();
          context.moveTo(cursor.x, cursor.y);
          context.lineTo(node.x, node.y);
          context.stroke();
        }
      }

      // Las líneas de un toque se apagan con su edad: a los 800 ms ya no hay
      // nada que dibujar. lastTime es el reloj del fotograma en curso, el
      // mismo que performance.now(), con el que se anotó el toque.
      for (const touch of touches) {
        const fade = 1 - (lastTime - touch.time) / TOUCH_FADE_MS;
        if (fade <= 0) continue;
        for (const node of nodes) {
          const distance = Math.hypot(node.x - touch.x, node.y - touch.y);
          if (distance > TOUCH_RADIUS) continue;
          context.globalAlpha = opacity.line * (1 - distance / TOUCH_RADIUS) * fade;
          context.beginPath();
          context.moveTo(touch.x, touch.y);
          context.lineTo(node.x, node.y);
          context.stroke();
        }
      }

      context.globalAlpha = opacity.node;
      for (const node of nodes) {
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    // El avance se multiplica por el tiempo transcurrido, no se suma un paso
    // fijo por fotograma: con un paso fijo, una pantalla de 120 Hz movería la
    // red al doble de velocidad que una de 60 Hz.
    function step(time: number) {
      // Tope de 50 ms: al volver de una pausa larga los nodos no dan un salto.
      const seconds = lastTime ? Math.min(time - lastTime, 50) / 1000 : 0;
      lastTime = time;
      touches = touches.filter((touch) => time - touch.time < TOUCH_FADE_MS);
      // Decaimiento exponencial: cada fotograma conserva la misma fracción del
      // empujón por segundo transcurrido, sea la pantalla de 60 o de 120 Hz.
      const pushLeft = Math.exp(-PUSH_DECAY * seconds);
      for (const node of nodes) {
        node.pushX *= pushLeft;
        node.pushY *= pushLeft;
        node.x += (node.vx + node.pushX) * seconds;
        node.y += (node.vy + node.pushY) * seconds;
        // Rebotan en los bordes para que la densidad se mantenga pareja. Se
        // fija el signo en vez de invertirlo: si el alto encoge (la barra del
        // celular), un nodo que quedó fuera vuelve en lugar de temblar en el
        // borde invirtiendo su velocidad en cada fotograma.
        if (node.x < 0) node.vx = Math.abs(node.vx);
        if (node.x > width) node.vx = -Math.abs(node.vx);
        if (node.y < 0) node.vy = Math.abs(node.vy);
        if (node.y > height) node.vy = -Math.abs(node.vy);
      }
      draw();
      frameId = requestAnimationFrame(step);
    }

    // Un solo sitio decide si el bucle corre. Así no puede haber dos bucles a
    // la vez, ni uno que siga gastando batería con la red fuera de pantalla.
    function updateLoop() {
      const shouldRun =
        hasStarted && isVisible && !document.hidden && !reducedMotionQuery.matches;
      if (shouldRun && !frameId) {
        lastTime = 0;
        frameId = requestAnimationFrame(step);
      } else if (!shouldRun && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
      // Con movimiento reducido la red se ve, pero quieta: un solo fotograma.
      if (hasStarted && !frameId) draw();
    }

    function resize() {
      if (!canvas || !context) return;
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      // Solo se regeneran los nodos si cambia el ancho. En el celular la
      // barra de direcciones cambia el alto al hacer scroll, y regenerar ahí
      // haría saltar la red entera.
      if (rect.width !== width) nodes = createNodes(rect.width, rect.height);
      width = rect.width;
      height = rect.height;
      // El lienzo se dibuja a la resolución real de la pantalla (con tope en
      // 2×, porque a 3× se triplica el trabajo y el ojo no lo nota) y
      // setTransform deja seguir dibujando en píxeles CSS.
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (hasStarted && !frameId) draw();
    }

    function handlePointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    // pointermove deja de llegar en cuanto el puntero sale de la ventana, así
    // que sin esto la última posición se quedaría guardada y la red seguiría
    // uniendo nodos a un cursor que ya no está: líneas hacia un punto vacío,
    // sobre todo si se sale por el borde derecho, donde vive la red.
    // pointerout salta también al pasar de un elemento a otro dentro de la
    // página; solo cuando relatedTarget es null el puntero no ha entrado en
    // ningún otro elemento, es decir, ha salido de la ventana.
    function handlePointerOut(event: PointerEvent) {
      if (event.relatedTarget === null) cursor = null;
    }

    // Un toque en la franja aparta los nodos cercanos y deja un rastro de
    // líneas. El canvas no recibe eventos (pointer-events-none), así que se
    // escucha en la ventana y se comprueba si el toque cayó dentro de él.
    // El listener es pasivo y nunca llama a preventDefault: tocar la red para
    // empezar a hacer scroll tiene que hacer scroll, como en el resto de la
    // página.
    function handlePointerDown(event: PointerEvent) {
      if (!canvas || event.pointerType !== "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;
      touches.push({ x, y, time: performance.now() });
      for (const node of nodes) {
        const dx = node.x - x;
        const dy = node.y - y;
        const distance = Math.hypot(dx, dy);
        if (distance > TOUCH_RADIUS || distance === 0) continue;
        // Más fuerte cuanto más cerca, en la dirección que aleja del dedo.
        const strength = TOUCH_PUSH * (1 - distance / TOUCH_RADIUS);
        node.pushX += (dx / distance) * strength;
        node.pushY += (dy / distance) * strength;
      }
    }

    function handleThemeChange() {
      readTheme();
      if (!frameId) draw();
    }

    // Al arrancar, el primer fotograma espera a que el navegador esté libre:
    // el titular se pinta primero y la red llega después, con un fundido.
    function start() {
      if (!canvas) return;
      hasStarted = true;
      readTheme();
      updateLoop();
      canvas.style.opacity = "1";
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      updateLoop();
    });
    intersectionObserver.observe(canvas);

    document.addEventListener("visibilitychange", updateLoop);
    reducedMotionQuery.addEventListener("change", updateLoop);
    // Si el visitante cambia el tema del sistema con la página abierta, la
    // red cambia de color al momento, sin recargar.
    darkQuery.addEventListener("change", handleThemeChange);
    if (finePointer && !reducedMotionQuery.matches) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerout", handlePointerOut, { passive: true });
    }
    // Solo sin cursor fino: en un portátil con pantalla táctil el ratón ya
    // tiene su propia interacción, y las dos a la vez se pisarían.
    if (!finePointer && !reducedMotionQuery.matches) {
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    }

    // Safari todavía no tiene requestIdleCallback: ahí se espera un rato fijo.
    const hasIdleCallback = "requestIdleCallback" in window;
    const startId = hasIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 300);

    // Al salir de la portada se deshace todo. Sin esto, cada visita dejaría
    // un bucle y unos listeners vivos trabajando para un canvas que ya no está.
    return () => {
      if (hasIdleCallback) window.cancelIdleCallback(startId);
      else window.clearTimeout(startId);
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      reducedMotionQuery.removeEventListener("change", updateLoop);
      darkQuery.removeEventListener("change", handleThemeChange);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  // pointer-events-none: es decoración y nunca debe quedarse con un clic.
  // Empieza transparente y el efecto lo hace aparecer; motion-safe hace que,
  // con movimiento reducido, aparezca sin fundido.
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none block size-full opacity-0 motion-safe:transition-opacity motion-safe:duration-[600ms]"
    />
  );
}
