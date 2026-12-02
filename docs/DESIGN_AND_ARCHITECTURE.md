# Propuesta de Diseño y Arquitectura Técnica — `ingporto.github.io`

> **Estado:** Propuesta v1.0 (Pendiente de validación de decisiones clave con David Portocarrero)  
> **Fecha:** 2026-12-01  
> **Propósito del documento:** Servir como fuente única de verdad (*handoff* técnico y de diseño) para continuar la implementación en futuras sesiones o con cualquier asistente de ingeniería.

---

## 1. Diagnóstico del Sitio Actual

El repositorio actual (`index.html`, `css/main.css`, `js/particles.js`) presenta tres limitaciones estructurales frente a los objetivos actuales:

1. **Stack obsoleto para contenido evolutivo:** HTML plano + Bootstrap 5.0-beta1 (CDN) + FontAwesome Pro CDN + AOS + `particles.js`. Agregar artículos de blog o hitos de carrera requiere duplicar estructura y mantener scripts imperativos difíciles de escalar.
2. **Desfase profesional:** La narrativa llega hasta ~2020–2021 (Coomunity, Tabica, Alcaldía de Cali) y aún mantiene enlaces caídos en Heroku (`tabica.herokuapp.com`, `nuque-dashboard.herokuapp.com`) y elementos visuales informales (animación de cabeza flotante estilo Futurama, `particles.js`). No refleja la trayectoria reciente (2021–2026): **Corporación Telentum (Cloud Ops & I+D+i)**, **Constructora Bolívar**, **Mercado Libre (Sr. Software Engineer in Platform Security)**, **EMBA (Westfield, 2025)** y **Zero Law Lab**.
3. **Incompatibilidad estética con el Brandbook:** Usa gradientes oscuros azul/púrpura (`#020024` -> `#171a20`), verde oliva (`#b8c586`) y partículas, elementos explícitamente prohibidos en `files/ZeroLawLab_Brandbook_v3.pdf` (Sección 2.2).

---

## 2. Decisión de Stack Tecnológico

### ¿Es suficiente el stack actual?
**No.** Mantener HTML/CSS/JS plano + Bootstrap CDN impediría lograr:
- Un **blog técnico en MDX** con resaltado de sintaxis en tiempo de compilación (cero JS en cliente).
- **Visualizaciones deterministas estilo Remotion** con línea de tiempo interactiva (`play/pause`, *scrubber*, pasos sincronizados).
- **Scrollytelling** fluido y **scrollbar indexado estilo SpaceXSI** sincronizado con `IntersectionObserver` y progreso real del viewport.
- **i18n bilingüe (ES/EN)** limpio para SEO y descarga/vista de ambos CVs.
- Metas del Brandbook (pág. 39): **Lighthouse >= 90** y carga **< 2.5 s en 3G**.

### Stack Propuesto: **Next.js (App Router) con Static Export (`output: 'export'`)**

| Capa | Elección | Justificación |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15/16 (`output: 'export'`) + TypeScript** | Genera HTML/CSS/JS estático puro en `/out`, 100 % compatible con GitHub Pages vía GitHub Actions. |
| **Estilos & Tokens** | **Tailwind CSS v4** + CSS Custom Properties | Mapeo exacto 1:1 de los tokens de Zero Law Lab (`Crema`, `Arena`, `Piedra`, `Grafito`, `Carbón`, `Pulso`). |
| **Tipografía** | `@fontsource/ibm-plex-sans` + `@fontsource/ibm-plex-mono` (o `next/font/google`) | Auto-hospedada en el export estático; garantiza cero FOUT y cumplimiento estricto de la superfamilia única IBM Plex. |
| **Iconografía** | `lucide-react` | Recomendada explícitamente en el Brandbook (pág. 28, licencia ISC, 24 px, trazo 2 px, terminaciones rectas). |
| **Animación & Scrollytelling** | `motion` (Framer Motion) + `IntersectionObserver` nativo | Ligero, declarativo, ideal para el Rail Scrollbar estilo SpaceXSI y transiciones sobrias sin rebotes artificiales. |
| **Visualizaciones de Código (estilo Remotion)** | **Opción A (Recomendada):** Motor React determinista (`requestAnimationFrame` + timeline por *keyframes*)<br>**Opción B:** `@remotion/player` embebido | La Opción A pesa ~5–15 KB gzipped y mantiene `Lighthouse >= 90` en 3G. La Opción B permite reutilizar composiciones reales de Remotion para exportar MP4 para LinkedIn/X. |
| **Blog & Portafolio** | **MDX local** (`gray-matter` + `next-mdx-remote` o `@next/mdx`) + **Shiki** | Compila los posts y resaltado de código en *build time* (0 KB de parser en cliente). |
| **Formulario de Contacto** | **`@formspree/react`** (`useForm('mrgookzq')`) | Coincide nativamente con el stack Next.js/React y funciona sin backend en GitHub Pages. |
| **Optimización de Imágenes** | `images: { unoptimized: true }` + `next-image-export-optimizer` (o pipeline Sharp en prebuild) | `next/image` por defecto requiere servidor Node; el optimizador estático genera WebP/AVIF responsivos para GitHub Pages. |

### Restricciones conocidas de `output: 'export'` (Decisiones técnicas)
1. **Sin servidor en runtime:** No usar Route Handlers dinámicos, Server Actions ni Middleware de Next.js.
2. **i18n en App Router:** Implementar rutas estáticas explícitas `/es/...` y `/en/...` usando `generateStaticParams()`, con `/` redirigiendo o mostrando el idioma principal elegido + etiquetas `hreflang` y `sitemap.xml` estático.
3. **Deploy:** Configurar `.github/workflows/deploy.yml` con `actions/configure-pages`, `actions/upload-pages-artifact` (apuntando a `./out`) y `actions/deploy-pages`.

---

## 3. Sistema Visual: Síntesis Zero Law Lab + VoidZero + Referencias

### Tokens del Brandbook (`ZeroLawLab_Brandbook_v3.pdf`)
- **Superficies y Tintas:**
  - `--bg-primary`: `#F4F1EA` (**Crema** — superficie principal, 60 %)
  - `--bg-secondary`: `#E6E1D6` (**Arena** — superficie secundaria, 20 %)
  - `--border-hairline`: `#D6D1C7` (**Piedra** — líneas `1px` y divisiones, nunca sombras)
  - `--text-secondary`: `#57534E` (**Grafito** — metadata, subtítulos, párrafos secundarios)
  - `--ink-primary`: `#141413` (**Carbón** — texto principal, botones primarios y **bloques de impacto**)
  - `--accent-pulse`: `#EA580C` (**Pulso** — máx. **2 %** del viewport, punto de estado plano; nunca fondo ni texto corrido)
  - **Funcionales de UI (solo estado de formulario/sistema):** `--state-error: #B42318`, `--state-success: #2E6B30`.
- **Tipografía:**
  - Única superfamilia: **IBM Plex** (`IBM Plex Sans` 300/400/500 y `IBM Plex Mono` 400/500).
  - **Display:** `64/68px` desktop, `32/36px` móvil (`font-weight: 500`, tracking `-0.035em`).
  - **Título 1:** `40/46px` desktop, `24/30px` móvil (`font-weight: 500`, tracking `-0.02em`).
  - **Título 2:** `28/34px` desktop, `20/26px` móvil.
  - **Cuerpo:** `18/28px` desktop, `16/24px` móvil (nunca < 16 px).
  - **Etiqueta:** `12/16px` en `IBM Plex Mono`, mayúsculas, tracking `+0.08em`.
- **Retícula y Geometría:**
  - Contenedor máximo `1200px`, 12 columnas en desktop (`gap: 24px`), 4 columnas en móvil (`gap: 16px`, margen `16px`).
  - **Sin sombras difusas ni degradados.** Todas las tarjetas y fichas se delimitan con `border: 1px solid var(--border-hairline)`.
  - Botones planos, `border-radius: 4px`, altura mínima `48px`.

### Resolución estética entre Brandbook (Crema) y VoidZero / SpaceXSI / Imagen 2 (Oscuros)
El Brandbook prohíbe explícitamente azules/morados "de IA", glows y degradados (pág. 12), mientras que permite fondos oscuros en **Carbón (`#141413`)** ("Tinta y fondos de impacto", pág. 21 y pág. 43) y **Fichas de sistema en Carbón plano** (pág. 27 y 35).

**Estrategia propuesta (Dualidad Editorial + Instrumento Oscuro):**
- La página vive en **Crema (`#F4F1EA`) / Arena (`#E6E1D6`)** como marca personal alineada a Zero Law Lab (esto la separa visualmente del 95 % de portafolios oscuros genéricos).
- Las secciones de **Ingeniería en Vivo (estilo Remotion / VoidZero)** y la **Ficha de Cierre / Contacto** utilizan bloques en **Carbón (`#141413`)** con retícula de puntos sutil (`#262523`), líneas `1px` (`#2E2D2A`), texto en Crema (`#F4F1EA`), indicadores activos en Pulso (`#EA580C`) y Éxito (`#2E6B30`), **eliminando el glow azul** de la Imagen 2 y reemplazándolo por precisión de instrumento.
- *(Nota: Si el propietario prefiere Dark-first con `#141413` como base global estilo VoidZero/SpaceXSI y Crema como bloques de lectura, toda la arquitectura de tokens soporta invertir el tema sin cambiar componentes).*

---

## 4. Arquitectura de Información y Secciones Clave

### 4.1 Scrollbar Indexado estilo SpaceXSI (Imagen 1)
- **Comportamiento en Desktop (`>= 1024px`):**
  - Se oculta el scrollbar nativo mediante CSS (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`) **manteniendo intacto el scroll nativo** (rueda, teclado `PageUp`/`PageDown`, accesibilidad).
  - Se monta un componente `<SectionRailScrollbar />` fijo en el borde derecho (`right: 20px`, `top: 10vh`, `height: 80vh`).
  - **Estructura visual:**
    - Columna izquierda del rail: Lista de etiquetas cortas alineadas a la derecha (`IBM Plex Mono`, 12px) correspondientes a cada capítulo/sección (ej. `01 · Perfil`, `02 · 2015–2026`, `03 · Ingeniería`, `04 · Portafolio`, `05 · Blog`, `06 · Contacto`). La sección activa se muestra en contraste pleno; las inactivas en Grafito atenuado.
    - Columna derecha del rail: Track vertical segmentado (`2px` ancho) dividido en bloques proporcionales a la altura de cada sección, con un marcador de progreso continuo que refleja el `scrollY` actual.
    - **Interacción:** Clic en cualquier etiqueta o segmento realiza `scrollIntoView({ behavior: 'smooth' })`; arrastrar (*drag*) sobre el rail vertical permite hacer *scrubbing* directo de la página.
- **Comportamiento en Móvil (`< 1024px`):**
  - El rail lateral no cabe sin tapar contenido; se transforma en un **indicador superior pegajoso minimalista (`sticky top-0`)** de `36px` de alto que muestra el capítulo actual (`02 · TRAYECTORIA / MERCADO LIBRE`) + barra de progreso lineal de `2px` en Carbón/Pulso.

### 4.2 Scrollytelling Timeline (`2015 – 2026`) en Página Principal
Inspirado en el esquema `Ficha de dato + Ficha de sistema + Señal de avance` del Brandbook:

- **Estructura Desktop (12 cols):**
  - **Panel Izquierdo (`col-span-5`, `sticky top-24`):**
    - Año y rango en `IBM Plex Mono` (`2025 — 2026`).
    - Empresa y **Sector** con etiqueta codificada (ej. `FINTECH & E-COMMERCE`, `PROPTECH & CONSTRUCCIÓN`, `I+D+i & CLOUD`, `FOODTECH`, `GOVTECH & SMART CITIES`).
    - **Señal de avance** (segmentos inclinados al ángulo del símbolo ZLL indicando madurez o etapa profesional).
    - **Visor Contextual Dinámico:** Cambia suavemente al cruzar cada hito en el scroll:
      - *2025–2026 Mercado Libre:* Mini-esquema de arquitectura `OAuth 2.0 / Istio + Envoy / Nginx`.
      - *2022–2025 Constructora Bolívar:* Ficha de producto `Bolívar Contigo PWA` + `Autodesk Bridge`.
      - *2021–2022 Corporación Telentum:* Ficha `Centro de I+D+i (11 prof.)` y arquitectura multi-cloud.
      - *2019–2020 Coomunity S.A.S.:* Ficha de software a la medida (requerimientos, web y móvil, datos). Tabica se muestra en Proyectos (PRJ-02), no en la trayectoria.
      - *2016–2018 Alcaldía de Cali (DATIC):* Fotografía documental real (`1540359113095.png` — Participación Ciudadana).
      - *2015 Urban Eyes (UAO / ACOFI):* Ficha de publicación académica.
  - **Panel Derecho (`col-span-7`, flujo vertical con hitos espaciados `min-h-[65vh]`):**
    - Rol, contexto real del problema resuelto, **3–4 logros concretos y verificables** (sin adjetivos vacíos), stack usado y **Evidencia Externa**:
      - Chips tipados con icono Lucide (`PAPER`, `REPO`, `PRODUCTO`, `PRENSA`, `POST / X`, `CERTIFICACIÓN`) que enlazan a fuentes reales en internet.

### 4.3 Visualizaciones de Ingeniería estilo Remotion (Imagen 2)
Componente `<EngineeringShowcase />` sobre bloque **Carbón (`#141413`)** con retícula de puntos sutil:
- **Anatomía del reproductor (fiel a la composición de la Imagen 2, adaptada a tokens ZLL):**
  1. **Header del reproductor:** Punto de estado (`Pulso #EA580C`) + título de escena (ej. `Escena 01 · Autenticación y validación de tráfico`) + reloj de duración en `IBM Plex Mono` (`0:07 / 0:24`).
  2. **Escenario central (3 zonas conectadas):**
     - **Panel izquierdo (Código/Origen):** Bloque de código real simplificado (sin secretos propietarios) con escritura progresiva / resaltado de línea activa (ej. `auth-token.ts` o `agent-loop.ts`).
     - **Nodo central (Procesador / Gateway):** Caja `1px` borde Piedra oscuro con icono Lucide, etiqueta en `IBM Plex Mono` y estado vivo (`✓ OAuth 2.0 · SLA Tier-1`).
     - **Panel derecho (Resultado / Observabilidad):** Estado de salida en tiempo real (ej. latencia de token, verificación Nginx compliance, o salida de un bucle agéntico con Graph RAG).
  3. **Subtítulo narrativo central:** Una sola línea clara explicando qué está ocurriendo (ej. *"Clasifica criticidad de servicios y valida la exposición antes de pasar por Nginx."*).
  4. **Controles de timeline:** Botón `Play / Pause` circular `1px` + 4 pasos numerados (`1 · Token`, `2 · Clasificar`, `3 · Validar`, `4 · Monitorear`) con barra de progreso de `2px` clicable para saltar a cualquier fase.
  5. **Strip inferior (`Stack / Ecosistema`):** Logos monocromos en Crema/Grafito (ej. `Java`, `Go`, `TypeScript`, `Kubernetes`, `Istio`, `AWS`, `GCP`, `Claude`, `Codex`).

### 4.4 Acceso Bilingüe al CV (ES / EN)
- Normalizar nombres de archivo en `public/cv/` (sin espacios ni caracteres especiales):
  - `public/cv/david-portocarrero-cv-es-2026.pdf` (origen actual: `files/David Portocarrero - Ingeniero MBA - HV -2026.pdf`)
  - `public/cv/david-portocarrero-cv-en-2026.pdf` (origen actual: `files/David Portocarrero - Software Engineer CV 2026 - English-.pdf`)
- Disponible desde:
  1. Barra superior / Hero (selector directo `CV [ES]` / `CV [EN]`).
  2. Página dedicada `/cv` (o `/es/cv` y `/en/cv`) con vista HTML estructurada e imprimible (`@media print`) + botón de descarga del PDF correspondiente.
- **Nota de corrección de datos en los CVs actuales:** Antes de publicar o pasar copy de los PDFs a la web, corregir erratas detectadas en los archivos originales (`Anthorpic` -> `Anthropic`, `IA model fine-tuning` -> `AI model fine-tuning`, `ajustada ajustadas` -> `ajustadas`, y unificar si Mercado Libre aparece como `feb 2025 - ago 2026` o `actual`).

---

## 5. Integración de Formspree (`mrgookzq`)

Dado el stack recomendado (**Next.js Static Export / React**), se aplica la guía **`@formspree/react`**:

```bash
npm install @formspree/react
```

Componente propuesto (`src/components/ContactForm.tsx`):

```tsx
'use client';

import { useForm, ValidationError } from '@formspree/react';

interface ContactFormProps {
  locale: 'es' | 'en';
}

export function ContactForm({ locale }: ContactFormProps) {
  const [state, handleSubmit] = useForm('mrgookzq');
  const isEs = locale === 'es';

  if (state.succeeded) {
    return (
      <div className="border border-[#2E6B30] bg-[#141413] p-6 text-[#F4F1EA]">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#2E6B30]">
          {isEs ? 'MENSAJE ENVIADO' : 'MESSAGE SENT'}
        </p>
        <p className="mt-2 text-base">
          {isEs
            ? 'Gracias por escribir. Te respondo por correo en menos de 48 horas.'
            : 'Thanks for reaching out. I will reply by email within 48 hours.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot anti-spam */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-[#D6D1C7]"
        >
          {isEs ? 'Nombre' : 'Name'}
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          className="mt-2 w-full rounded-[4px] border border-[#57534E] bg-[#1C1B19] px-4 py-3 text-[#F4F1EA] placeholder-[#57534E] focus:border-[#F4F1EA] focus:outline-none"
        />
        <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-1 font-mono text-xs text-[#B42318]" />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-[#D6D1C7]"
        >
          {isEs ? 'Correo electrónico' : 'Email'}
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="mt-2 w-full rounded-[4px] border border-[#57534E] bg-[#1C1B19] px-4 py-3 text-[#F4F1EA] placeholder-[#57534E] focus:border-[#F4F1EA] focus:outline-none"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 font-mono text-xs text-[#B42318]" />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-[#D6D1C7]"
        >
          {isEs ? 'Mensaje' : 'Message'}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-2 w-full rounded-[4px] border border-[#57534E] bg-[#1C1B19] px-4 py-3 text-[#F4F1EA] placeholder-[#57534E] focus:border-[#F4F1EA] focus:outline-none"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 font-mono text-xs text-[#B42318]" />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-[#F4F1EA] px-6 font-medium text-[#141413] transition-colors hover:bg-[#E6E1D6] disabled:opacity-50"
      >
        <span className="h-2 w-2 rounded-full bg-[#EA580C]" aria-hidden="true" />
        {state.submitting
          ? (isEs ? 'Enviando...' : 'Sending...')
          : (isEs ? 'Enviar mensaje' : 'Send message')}
      </button>
    </form>
  );
}
```

---

## 6. Criterios Objetivos Anti-IA-Slop (Rúbrica de Calidad)

Para evitar que el sitio se perciba como generado genéricamente por IA, toda pieza de texto, diseño o código debe pasar estos **8 criterios verificables** antes de considerarse lista:

| # | Dimensión | Criterio Objetivo (Pasa / Falla) | Cómo verificarlo |
| :--- | :--- | :--- | :--- |
| 1 | **Vocabulario (ES/EN)** | **0 ocurrencias** de términos prohibidos: *disruptivo, revolucionario, sinergia, potenciar, de vanguardia, apasionado por, transformative, delve, leverage, elevate, cutting-edge, seamless, game-changer, unleash*. | Script de check (`npm run check:copy`) sobre `src/` y `content/`. |
| 2 | **Evidencia por logro** | Cada tarjeta de experiencia o proyecto contiene al menos **2 anclas reales**: arquitectura/herramienta específica + resultado observable o enlace externo verificable. | Revisión en schema Zod del archivo de datos `timeline.ts`. |
| 3 | **Voz directa ("El ingeniero amigo")** | Oraciones cortas, verbos activos en primera persona, datos concretos (equipos de 3 o 11 personas, OAuth 2.0, 24/7, años reales). Sin emojis decorativos en encabezados. | Lectura en voz alta + regla editorial de máx. 1 idea por bloque. |
| 4 | **Cero clichés visuales de IA** | **0 gradientes decorativos**, **0 glows/box-shadows difusos**, **0 colores azul/morado neón**, **0 ilustraciones de robots/circuitos/cerebros**. | Auditoría CSS / grep de clases Tailwind prohibidas (`bg-gradient`, `blur-`, `shadow-lg`, `shadow-xl`). |
| 5 | **Presupuesto de acento (`Pulso`)** | El color `#EA580C` ocupa **<= 2 %** del área de cualquier pantalla y solo aparece como punto de estado o indicador de foco activo, nunca como fondo de botón o párrafo. | Inspección visual en capturas de desktop y móvil. |
| 6 | **Monofamilia tipográfica** | Solo `IBM Plex Sans` e `IBM Plex Mono`. Ninguna fuente externa adicional (ni siquiera para bloques de código). | Revisión de `document.fonts` en DevTools. |
| 7 | **Fotografía auténtica** | Fotos reales sin marcas de agua de IA. *(Nota: `images/Gemini_Generated_Image_.png` tiene el ícono de Gemini abajo a la derecha; se recomienda usar `images/crop-img.png` o una foto original de cámara sin edición generativa visible).* | Revisión manual de `public/images/`. |
| 8 | **Variación estructural** | No repetir el mismo patrón de "3 tarjetas iguales con ícono arriba y título centrado" en todas las secciones. Alternar asimetría editorial, scrollytelling sticky, escenario de código y tabla/lista técnica. | Revisión de wireframe por sección. |

---

## 7. Auditoría de Activos Existentes en el Repositorio

- **Fotos nuevas:**
  - `images/crop-img.png`: Retrato en primer plano con luz natural diurna en plaza urbana. **Recomendada** para el Hero / Sobre mí (cumple regla 6.5 del Brandbook: luz real, tono tranquilo).
  - `images/Gemini_Generated_Image_.png`: Retrato de medio cuerpo, pero incluye marca de agua de Gemini en la esquina inferior derecha y desenfoque sintético. **Requiere confirmación** (no usar sin recortar o reemplazar por original).
  - `images/1540359113095.png`: Fotografía documental real de David presentando *Participación Ciudadana* (ideal para el hito 2018 en Alcaldía de Cali).
- **CVs 2026:**
  - `files/David Portocarrero - Ingeniero MBA - HV -2026.pdf`
  - `files/David Portocarrero - Software Engineer CV 2026 - English-.pdf`
- **Brandbook:**
  - `files/ZeroLawLab_Brandbook_v3.pdf` (Rev 3.0 — Noviembre 2026).

---

## 8. Decisiones Confirmadas (Cerradas el 2026-12-01)

1. **Paleta dominante:** **Arranque Crema (`#F4F1EA`)** con bloques de ingeniería y contacto en **Carbón (`#141413`)**, fiel al Brandbook v3.0 de Zero Law Lab.
2. **Posicionamiento principal:** **Senior Software / Platform Security & AI Engineer** (con respaldo de experiencia en I+D+i, liderazgo técnico y EMBA).
3. **Motor de animaciones de ingeniería:** **Motor React ultraligero determinista** (`requestAnimationFrame` + timeline por keyframes) inspirado en la estética Remotion de la imagen de referencia.
4. **Idioma principal y artículos iniciales del blog:** **Español** por defecto (`/` y `/es`, con versión en inglés en `/en`). Temas semilla iniciales:
   - *El rol de un Software Engineer en la era de la IA*
   - *SDLC y ADLC: diferencias y cómo implementar*
   - *Patrones de diseño seguro en AI-Powered Web Applications*
5. **Enlaces externos del Timeline:** Se integran enlaces verificables encontrados (`acofipapers.org`, `semanticscholar.org`, `micaliparticipa.cali.gov.co`, `cali.gov.co`, `constructorabolivar.com`, `bolivarcontigo.com`, `talentum.edu.co`, `github.com/IngPorto/*`, `linkedin.com/in/davidportocarrero`, `x.com/ingporto`). Los enlaces específicos aún no localizados (hilos puntuales, prensa de Tabica/Zero Law Lab) quedan marcados explícitamente como pendientes para completarlos después.
6. **Estado actual y fotografía:** Mercado Libre registrado como **`feb 2025 - ago 2026`**. Retrato principal usando `images/Gemini_Generated_Image_.png` (respaldado por `images/crop-img.png` y `images/1540359113095.png` en la línea del tiempo).

---

## 9. Revisión 2026-12-01: errores de navegación y limpieza anti-slop

**Errores corregidos**
- `SectionRailScrollbar`: el valor por defecto `darkSectionIds = [...]` creaba un array nuevo en cada render y disparaba un bucle infinito ("Maximum update depth exceeded"). Ahora es una constante de módulo y `setMetrics` solo actualiza si las medidas cambian.
- Saltos por ancla (`#trayectoria`, `#contacto`…) quedaban bajo el navbar sticky: `scroll-margin-top` global en `section[id]`.
- `EngineeringShowcase` re-renderizaba 60 veces/s aunque estuviera fuera de pantalla: ahora se pausa fuera del viewport y arranca en pausa con `prefers-reduced-motion`.
- `<html lang>` era siempre `es`; el Navbar lo corrige en `/en`.

**Reglas editoriales añadidas**
- Nada del proceso de diseño en el copy visible (ni "scrollytelling", ni "estilo Remotion", ni el pie describiendo el sistema visual).
- Los enlaces sin URL (`PENDIENTE`) siguen en los datos como recordatorio, pero no se muestran.
- Los cargos deben coincidir con los PDFs del CV.
- Las escenas de `EngineeringShowcase` se presentan como ilustrativas; sin cifras que parezcan métricas reales.
- Se eliminó la "señal de avance" (nivel 1–4 por etapa): un visitante la leía como una autocalificación.
