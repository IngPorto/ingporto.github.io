# David Portocarrero (@ingporto) — Sitio Personal, Portafolio y Blog

Sitio estático generado con **Next.js (App Router · `output: 'export'`)**, **TypeScript**, **Tailwind CSS v4** y el sistema de identidad de **Zero Law Lab Brandbook v3.0** (`Crema #F4F1EA`, `Arena #E6E1D6`, `Piedra #D6D1C7`, `Grafito #57534E`, `Carbón #141413`, `Pulso #EA580C`, tipografía `IBM Plex Sans` + `IBM Plex Mono`).

## Comandos principales

```bash
npm install
npm run dev          # Servidor local con Turbopack
npm run check:copy   # Auditoría automática Anti-IA-Slop y tokens visuales
npm run typecheck    # Verificación estricta de TypeScript
npm run build        # Genera la exportación estática en ./out
```

## Estructura clave

- `src/data/timeline.ts`: Hitos de experiencia (`2015–2026`), logros, stack y enlaces externos (`PENDIENTE` marca enlaces por completar).
- `src/data/engineering-scenes.ts`: Escenas interactivas deterministas estilo Remotion.
- `src/data/portfolio.ts`: Casos técnicos de portafolio.
- `src/content/blog/{es,en}/*.md`: Artículos del blog compilados con `unified` + `shiki`.
- `src/components/SectionRailScrollbar.tsx`: Barra de scroll vertical indexada por sección (estilo SpaceXSI).
- `src/components/ContactForm.tsx`: Formulario conectado a Formspree (`mrgookzq`) vía `@formspree/react`.
- `docs/DESIGN_AND_ARCHITECTURE.md`: Decisiones de diseño, tokens, rúbrica anti-slop y arquitectura completa.

## Despliegue en GitHub Pages

El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) ejecuta `npm run check:copy`, `npm run typecheck`, `npm run build` y publica `./out` en GitHub Pages. Asegúrate de tener configurado **Settings -> Pages -> Source: GitHub Actions** en el repositorio.
