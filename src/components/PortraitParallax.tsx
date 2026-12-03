'use client';

import { createElement, useEffect, useState } from 'react';

/**
 * Retrato del hero con profundidad (img-auto-parallax, de antfu).
 *
 * - El HTML estático lleva un <img> normal: el web component no tiene <slot>, así que antes de registrarse
 *   no pintaría nada. En el cliente se registra el componente y se reemplaza el <img> por <img-auto-parallax>.
 * - `src-depth` apunta a un mapa de profundidad precalculado (`npm run depth`): el visitante no descarga el
 *   modelo de 19 MB ni ONNX Runtime, y en equipos sin WebGPU se usa WebGL con el mismo mapa.
 * - El componente respeta `prefers-reduced-motion` y, sin contexto seguro (http), se comporta como un <img>.
 */
const SRC = '/images/david-portrait.png';
const DEPTH = '/images/david-portrait.depth.png';

export default function PortraitParallax({ alt }: { alt: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    import('img-auto-parallax/define')
      .then(() => customElements.whenDefined('img-auto-parallax'))
      .then(() => {
        if (alive) setReady(true);
      })
      .catch(() => {
        /* sin soporte: se queda la imagen normal */
      });
    return () => {
      alive = false;
    };
  }, []);

  const className = 'block h-full w-full object-cover object-center';

  if (!ready) {
    return <img src={SRC} alt={alt} width={864} height={1184} className={className} />;
  }

  return createElement('img-auto-parallax', {
    src: SRC,
    'src-depth': DEPTH,
    alt,
    width: '864',
    height: '1184',
    strength: '0.02',
    'focus-depth': '0.28',
    'focus-blur': '0.3',
    'focus-blur-on': 'hover',
    smoothing: '540',
    idle: 'sway',
    class: className,
  });
}
