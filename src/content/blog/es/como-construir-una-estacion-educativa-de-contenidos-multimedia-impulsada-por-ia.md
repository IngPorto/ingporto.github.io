---
title: "Cómo sumar IA a una estación educativa sin internet: un modelo pequeño detrás de Nginx"
date: "2026-12-13"
category: "GUÍA PRÁCTICA"
summary: "Un modelo pequeño puede correr sin internet como un servicio más de una estación escolar, aunque sin GPU atiende a pocos alumnos a la vez. Probé Gemma 4 E2B en CPU: acertó 4 de 5 preguntas escolares, y con cuatro estudiantes simultáneos el último esperó casi minuto y medio."
tags:
  - IA local
  - Educación rural
  - Ollama
  - Gemma
  - Docker
---

En 2022, el **64,7 % de las sedes educativas rurales de Colombia que tenían algún equipo o servicio TIC seguía sin internet**, frente al 7,6 % en zonas urbanas, según el [boletín de Educación Formal 2022 del Departamento Administrativo Nacional de Estadística (DANE)](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf). En regiones apartadas la brecha crecía: el [Informe 98 del Laboratorio de Economía de la Educación (LEE) de la Universidad Javeriana](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) ubica sin conexión al 89,8 % de las sedes rurales en Chocó y al 84,8 % en Nariño.

Cuando la nube no es una opción, el aula necesita un servidor local que reparta Wi-Fi y enrute aplicaciones mediante un proxy inverso. Dentro de esa estación offline, un **modelo de lenguaje pequeño puede operar como un servicio más**. La limitación real es el cómputo: sin GPU atiende a pocos estudiantes a la vez y el modelo se elige según la memoria disponible.

En 2022 construí en Talentum la base técnica del **Tumlab**, una estación portátil de contenidos educativos para escuelas rurales hecha con Docker, Nginx y una red Wi-Fi local. En diciembre de 2026 retomé ese patrón con herramientas abiertas y monté una capa nueva de IA sobre Gemma 4 E2B para medir qué tan viable resulta en CPU.

**Antes de empezar**

- Se asume: experiencia básica con Docker y nociones de red local (Wi-Fi, DHCP y DNS).
- Probado con: Ollama 0.40.19, Nginx 1.27 y `gemma4:e2b` solo en CPU, con límite de 4 núcleos y 8 GB de RAM (2026-12-13).
- Código: [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38).
- Réplica guiada por un agente de IA: [skill de réplica](https://github.com/IngPorto/estacion-educativa-ia-offline/blob/main/.claude/skills/replicar-prueba/SKILL.md) (`/replicar-prueba` en Claude Code).

**En este artículo:**

1. [La estación es una red local que funciona sin internet](#1-la-estación-es-una-red-local-que-funciona-sin-internet): el punto de acceso Wi-Fi, el proxy y los contenedores.
2. [Empieza por el objetivo de aprendizaje](#2-empieza-por-el-objetivo-de-aprendizaje): cómo traducir necesidades del aula a servicios offline.
3. [Elige el modelo por la memoria que tienes](#3-elige-el-modelo-por-la-memoria-que-tienes): qué mirar en tres modelos abiertos de menos de 4B.
4. [Monta el modelo como un contenedor más detrás del proxy](#4-monta-el-modelo-como-un-contenedor-más-detrás-del-proxy): la configuración de Docker Compose y Nginx.
5. [Dale herramientas acotadas: el modelo como enrutador](#5-dale-herramientas-acotadas-el-modelo-como-enrutador): por qué acotarlo a búsquedas curadas y un laboratorio maker.
6. [Verifica que funciona y mide la fila](#6-verifica-que-funciona-y-mide-la-fila): velocidad por respuesta, consumo en RAM y tiempos de espera.
7. [El docente revisa: el modelo se equivocó en fracciones](#7-el-docente-revisa-el-modelo-se-equivocó-en-fracciones): errores reales, compromisos y cuándo no conviene.

## 1. La estación es una red local que funciona sin internet

Toda la estación funciona en el salón como una intranet autónoma. Los estudiantes se conectan por Wi-Fi al servidor local y el proxy distribuye las rutas hacia cada servicio en contenedores; internet solo se usa antes del despliegue para descargar imágenes, contenidos y pesos de modelos.

En el diseño de 2022, el servidor cumplía funciones de enrutador: creaba su propia red inalámbrica, asignaba IPs por DHCP y resolvía nombres internos mediante DNS. Así, portátiles y tabletas abrían un portal web central (el hub de contenidos) y Nginx enviaba cada ruta HTTP hacia un contenedor Docker sobre Linux.

El equipo físico tampoco tiene que ser un servidor grande. Como reseñó [TintaTIC en noviembre de 2022](https://tintatic.com/tumlab-iniciativa-para-que-ninos-del-campo-mejoren-su-educacion/), el Tumlab usaba microservidores conectados a bancos de energía para operar en zonas sin infraestructura estable. Ese enfoque encaja bien con un mini PC modesto, siempre que valides el consumo eléctrico en el hardware final.

<figure role="group" aria-labelledby="fig-estacion-contenedores-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/estacion-contenedores-es.svg" alt="Diagrama de contenedores de una estación educativa offline con un modelo de IA detrás de Nginx." width="1227" height="591" loading="lazy" decoding="async" />
<figcaption id="fig-estacion-contenedores-es"><strong>Diagrama de contenedores (C4): estación educativa offline.</strong> El modelo es una ruta más del proxy: no cambia el resto de la estación. La capa de IA (borde punteado) es la propuesta de 2026; el resto es la arquitectura base con piezas de código abierto.</figcaption>
<details><summary>Descripción</summary><p>Los portátiles y tabletas del aula se conectan por Wi-Fi al punto de acceso de la estación, que asigna direcciones (DHCP) y resuelve nombres (DNS) sin internet. Nginx, como proxy inverso, envía cada ruta por HTTP a un servicio en contenedor: el hub web, Kiwix con Wikipedia offline, Kolibri, Moodle con H5P y, en la ruta /ia/, Ollama con el modelo Gemma 4 E2B, marcado con borde punteado como la capa nueva de 2026.</p></details>
</figure>

## 2. Empieza por el objetivo de aprendizaje

Antes de instalar un modelo conviene definir qué necesita enseñar el docente. Cada contenedor debe responder a un problema concreto del aula, nunca al revés.

En 2022 trabajé junto a tres educadoras líderes, cada una con más de diez años de trayectoria y un equipo de tres docentes. Ellas planteaban sus retos desde la malla curricular, y mi trabajo consistía en traducirlos a software abierto que corriera sin conexión:

| Necesidad (en palabras del docente) | Recurso offline | Cómo funciona sin internet |
|---|---|---|
| Aprender fracciones | Simulaciones de PhET ("Fractions: Intro") y GeoGebra | La [app de PhET](https://phet.colorado.edu/en/help-center/running-sims/android) (Android, USD 0,99 por equipo) permite usar todas sus simulaciones HTML5 sin red; las [apps instaladas de GeoGebra](https://www.geogebra.org/download) también operan de forma local |
| Laboratorios de química y física donde no los hay | Simulaciones de PhET | Las mismas simulaciones interactivas de laboratorio corren directo en el dispositivo |
| Acceso a repositorios y bibliotecas | Wikipedia offline con [Kiwix](https://kiwix.org/) | Empaqueta Wikipedia y otros acervos libres en archivos locales consultables desde el navegador |
| Cursos y actividades interactivas | [Kolibri](https://learningequality.org/kolibri/), Moodle con [H5P](https://h5p.org/) | Kolibri distribuye cursos fuera de línea; Moodle aloja actividades HTML5 creadas con el *plugin* de H5P |

Una vez cubiertos esos repositorios, surge la pregunta práctica de qué aporta un modelo local de lenguaje y cuál cabe en la memoria sin asfixiar el resto del servidor.

## 3. Elige el modelo por la memoria que tienes

Para escoger el candidato revisé las fichas técnicas públicas (*model cards*) de tres modelos pequeños con licencia abierta. En una máquina de 8 GB de RAM sin GPU, la huella en memoria pesa más que cualquier puntaje en benchmarks generales.

| Modelo | Licencia | Tamaño | Idiomas | Herramientas | Razonamiento |
|---|---|---|---|---|---|
| [Gemma 4 E2B](https://ai.google.dev/gemma/docs/core/model_card_4) | Apache 2.0 | 2,3B efectivos (5,1B con *embeddings*) | Más de 35 de fábrica | Nativas | Configurable |
| [Qwen3.5 2B](https://huggingface.co/Qwen/Qwen3.5-2B) | Apache 2.0 | 2B | 201 idiomas y dialectos | Sí | Desactivado por defecto |
| [Phi-4-mini-instruct](https://huggingface.co/microsoft/Phi-4-mini-instruct) | MIT | 3,8B | Sin verificar en español | Sí | — |

Elegí **Gemma 4 E2B** para iniciar las pruebas por dos motivos concretos: declara soporte nativo para herramientas en más de 35 idiomas y permite apagar o encender su razonamiento por petición. En CPU ocupó 4,7 GiB y el contenedor llegó a 7,33 de los 8 GiB límite, lo que deja poco margen si corre junto a Kiwix, Kolibri y Moodle.

Ese consumo responde a que sus 2,3B parámetros efectivos suben a 5,1B cuando cuentas las tablas de *embeddings* cargadas en RAM. Si dispones de menos memoria, conviene probar **Qwen3.5 2B**, mientras que Phi-4-mini es más pesado y sus datos públicos llegan solo a junio de 2024. Las cifras de esos dos modelos salen de sus fichas técnicas, pues la medición en máquina se centró en Gemma 4 E2B.

## 4. Monta el modelo como un contenedor más detrás del proxy

Sumar IA local no obliga a rehacer la estación, ya que Ollama queda detrás de Nginx en su propia ruta (`/ia/`) al lado del hub y Wikipedia offline. Para simular un mini PC modesto en `compose.yaml`, limité el contenedor a 4 núcleos de CPU y 8 GB de RAM:

```yaml
# Minimal offline station: Nginx in front, a small model behind it.
# CPU-only and capped at 4 cores / 8 GB to mimic a modest mini PC.
services:
  ollama:
    image: ollama/ollama:0.40.19
    volumes:
      - models:/root/.ollama
    deploy:
      resources:
        limits:
          cpus: "4"
          memory: 8g
  proxy:
    image: nginx:1.27-alpine
    ports:
      - "8088:80"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - ollama
volumes:
  models:
```

En `nginx.conf` conviene desactivar el almacenamiento en búfer (`proxy_buffering off`) para transmitir cada token apenas se genera. También subí `proxy_read_timeout` a 300 segundos para que Nginx no corte peticiones lentas en CPU:

```nginx
server {
  listen 80;
  # The hub would live at /; the model is one more route.
  location /ia/ {
    proxy_pass http://ollama:11434/;
    proxy_buffering off;          # stream tokens to the student
    proxy_read_timeout 300s;      # CPU inference can be slow
  }
}
```

Mientras todavía tengas internet, levantas ambos contenedores, descargas una vez los pesos de Gemma 4 E2B y validas el proxy antes de desconectar el cable:

```bash
docker compose up -d
docker compose exec ollama ollama pull gemma4:e2b
curl -s http://localhost:8088/ia/api/version
```

Si la ruta responde bien, verás la versión del motor en la terminal:

```text
{"version":"0.40.19"}
```

## 5. Dale herramientas acotadas: el modelo como enrutador

En lugar de dejar que un modelo pequeño improvise respuestas libres, resulta mucho más confiable **usarlo como enrutador hacia recursos curados**. Su tarea consiste en entender preguntas en español y emitir llamadas estructuradas hacia funciones locales.

Para probarlo definí dos herramientas simuladas —`buscar_wikipedia` y `buscar_recurso` sobre el catálogo del hub— y envié cinco consultas reales en español sin ajustes previos. En los cinco intentos escogió la función correcta con argumentos válidos; ante "Necesito una simulación para enseñar fracciones en quinto", llamó a `buscar_recurso` con `{'materia': 'Matemáticas', 'tema': 'fracciones'}`.

<figure role="group" aria-labelledby="fig-secuencia-herramientas-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/secuencia-herramientas-es.svg" alt="Secuencia de una petición en la que el modelo elige la herramienta buscar_recurso." width="1781" height="588" loading="lazy" decoding="async" />
<figcaption id="fig-secuencia-herramientas-es"><strong>Diagrama de secuencia: el modelo como enrutador.</strong> El modelo solo decide qué herramienta llamar y con qué datos; los recursos salen del catálogo curado. En la prueba, el catálogo fue simulado.</figcaption>
<details><summary>Descripción</summary><p>Un docente envía por HTTP a Nginx la petición "Necesito una simulación para enseñar fracciones en quinto". Nginx la reenvía a Ollama con dos herramientas declaradas y el razonamiento desactivado, por lo que el modelo responde invocando buscar_recurso para Matemáticas y fracciones, y la aplicación consulta ese índice para devolver recursos curados.</p></details>
</figure>

Llegar a cinco de cinco aciertos exigió corregir un ajuste previo. Con un límite de 200 tokens de salida (`num_predict: 200`), la primera ejecución tenía el razonamiento interno de Gemma 4 activado por defecto: las cinco respuestas salieron vacías y solo acertó una herramienta porque gastaba el presupuesto pensando. Como indica la [documentación de Ollama](https://docs.ollama.com/capabilities/thinking), `"think": false` desactiva esa fase y libera los tokens para la respuesta:

```python
# Imports, TOOLS and messages omitted; see bench.py in the repo.
# Gemma 4 reasons before answering; with a 200-token budget the
# reasoning eats the whole answer, so it is switched off here.
body = {"model": "gemma4:e2b", "messages": messages,
        "stream": False, "think": False, "tools": TOOLS,
        "options": {"num_predict": 200, "temperature": 0}}
req = urllib.request.Request(
    "http://localhost:8088/ia/api/chat", json.dumps(body).encode(),
    {"Content-Type": "application/json"})
with urllib.request.urlopen(req, timeout=600) as r:
    calls = json.load(r)["message"].get("tool_calls") or []
```

En un despliegue real, Wikipedia offline ya cuenta con [OpenZIM MCP](https://pypi.org/project/openzim-mcp/), un conector MCP (*Model Context Protocol*) para consultar archivos ZIM de Kiwix sin red. En cambio, el catálogo propio del hub no tiene un conector estándar equivalente, así que habría que exponerlo desde la aplicación web.

Además de responder consultas escolares, publicar `/ia/` en la red local habilita un **laboratorio maker** para aprender a construir con IA sin pagar APIs en la nube. Practicar sobre ese endpoint replica las mismas tres disciplinas que aplico al poner un bot comercial en producción:

- **Escribir una herramienta:** definir el contrato de `buscar_recurso` y lograr que el modelo respete sus parámetros.
- **Evaluar al modelo:** armar una batería de preguntas esperadas y medir aciertos antes de tocar prompts o pesos.
- **Cazar errores:** detectar dónde falla el modelo y poner barreras en código o revisión humana.

## 6. Verifica que funciona y mide la fila

Con el razonamiento desactivado y tope de 200 tokens, ejecuté cinco preguntas escolares en español para medir velocidad, RAM y concurrencia en CPU. El modelo generó entre 6 y 7,5 tokens por segundo —entre 13,8 y 31,0 segundos por respuesta— usando ~4,7 GiB de memoria residente.

El cuello de botella aparece cuando varios estudiantes consultan a la vez, pues Ollama atiende las peticiones en fila por defecto. Dos estudiantes simultáneos dejaron al segundo esperando 34,7 segundos, y cuatro peticiones juntas llevaron al último alumno a esperar **89,2 segundos**, casi minuto y medio:

<figure role="group" aria-labelledby="fig-fila-4-estudiantes-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-es.svg" alt="Barras con el tiempo de respuesta de 4 peticiones simultáneas: 23,0, 36,2, 62,3 y 89,2 segundos." width="982" height="339" loading="lazy" decoding="async" />
<figcaption id="fig-fila-4-estudiantes-es"><strong>Gráfico de barras: espera con 4 estudiantes a la vez.</strong> El último alumno espera 89 segundos porque Ollama atiende las peticiones en fila. Fuente: medición propia, 2026-12-13, Ollama 0.40.19 sin GPU. <a href="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-es.csv">Datos (CSV)</a>.</figcaption>
<details><summary>Descripción</summary><p>Gráfico horizontal de cuatro barras que muestra la latencia acumulada bajo la cola secuencial por defecto al enviar cuatro consultas al mismo tiempo a Gemma 4 E2B en CPU: de poco más de veinte segundos en la primera respuesta hasta casi minuto y medio en la cuarta.</p></details>
</figure>

Estos cuatro síntomas resumen los tropiezos más probables al llevar el montaje a un salón:

**Problemas comunes**

| Síntoma | Causa probable | Solución |
|---|---|---|
| El modelo devuelve una respuesta vacía | El bloque de razonamiento consumió todo el límite de tokens | Enviar `"think": false` o subir `num_predict` |
| El modelo no invoca la herramienta | Mismo problema: se quedó sin presupuesto de tokens tras pensar | Desactivar el razonamiento con `"think": false` |
| Los estudiantes esperan más de un minuto | En CPU y por defecto, Ollama encola las solicitudes | Organizar turnos por grupos o usar un equipo con GPU |
| La RAM llega al tope del contenedor | El modelo y los demás servicios compiten por 8 GB | Probar un modelo de 2B totales o ampliar la memoria |

## 7. El docente revisa: el modelo se equivocó en fracciones

Incluso cuando responde a tiempo, un modelo de 2,3B parámetros efectivos comete errores conceptuales graves. Cuatro de las cinco preguntas escolares salieron claras y correctas, pero la quinta falló en matemática básica.

Ante "¿Por qué 3/4 es mayor que 2/3?", Gemma 4 E2B respondió que esa afirmación "es incorrecta", pese a que 3/4 equivale a 9/12 y 2/3 a 8/12. Que el tropiezo ocurriera justo en fracciones —el primer tema que pidieron las educadoras en 2022— muestra por qué un estudiante solo frente al chat aprendería reglas falsas.

<figure role="group" aria-labelledby="fig-error-fracciones">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/error-fracciones.png" alt="Salida de terminal en la que Gemma 4 E2B afirma que 3/4 no es mayor que 2/3." width="860" height="269" loading="lazy" decoding="async" />
<figcaption id="fig-error-fracciones"><strong>Captura: respuesta del modelo a una pregunta de fracciones.</strong> El modelo niega que 3/4 sea mayor que 2/3, que sí lo es (9/12 frente a 8/12). Texto literal de la salida, recortado. Fuente: prueba propia; repetida el 2026-12-14 con temperatura 0 para mostrar las tildes, y la respuesta coincidió con la del 2026-12-13.</figcaption>
<details><summary>Descripción</summary><p>Captura de terminal con el prompt en español "¿Por qué 3/4 es mayor que 2/3? Explícalo con un ejemplo de comida." y los dos primeros párrafos de salida, donde el modelo tacha la pregunta de capciosa y resalta la frase errónea que niega la desigualdad.</p></details>
</figure>

Por eso el flujo más seguro **pone al docente como revisor**: el modelo convierte un objetivo de clase en simulaciones sugeridas o en un borrador de actividad H5P, y el profesor valida todo antes de llevarlo al aula. Así ganas autonomía total y privacidad dentro de la sede, aunque aceptas menor precisión que en la nube y colas visibles sin GPU.

Descarta este enfoque en tres casos claros:

- **Cuando la sede ya tiene internet estable:** un servicio en la nube suele ser más preciso y barato de mantener.
- **Sin revisión docente previa:** no pongas el modelo como tutor directo frente a los alumnos.
- **Si prefieres ejecutar la IA en cada equipo del estudiante:** motores como [WebLLM](https://webllm.mlc.ai/docs) dependen de WebGPU y fallarán en tabletas antiguas, mientras que el servidor central da la misma base a todo el salón.

## En resumen

- **Dimensiona la concurrencia antes de comprar:** con cuatro consultas simultáneas en CPU, el último alumno esperó 89 segundos en la fila de Ollama.
- **Apaga el razonamiento cuando uses herramientas:** con límites cortos de tokens, Gemma 4 gasta el presupuesto pensando antes de emitir el JSON; evalúa siempre con preguntas reales de tu currículo.
- **No sustituyas el criterio del docente:** el fallo en fracciones demuestra que el costo operativo principal es el tiempo de revisión del profesor.
- **Reutiliza el patrón web clásico si vienes de ingeniería:** el motor de inferencia vive como un contenedor más detrás de Nginx con `proxy_buffering off`.

---

**Método y límites.** Prueba del 2026-12-13 en un PC (AMD Ryzen 5 3600X con Docker Desktop en Windows) limitado a 4 núcleos y 8 GB sin GPU, con herramientas simuladas. Es una ejecución pequeña de cinco preguntas y cinco llamadas que no midió paralelismo de Ollama, consumo con batería ni hardware mini PC real.

**Datos.** La cifra nacional viene de la Tabla 2 del [boletín EDUC-2022 del DANE](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf): solo 35,3 % de sedes rurales con TIC tenía internet, cifra conservadora al excluir sedes sin equipos. El detalle departamental sale de la Gráfica 8 del [Informe 98 del LEE](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) (julio de 2024), cuyo texto y gráfica discrepan (69,4 % vs. 76,8 %).

**Código.** [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38) incluye `compose.yaml`, `nginx.conf`, el script de pruebas y las salidas originales. Si repites la medición con el [skill de réplica](https://github.com/IngPorto/estacion-educativa-ia-offline/blob/main/.claude/skills/replicar-prueba/SKILL.md) y compartes tu informe en un issue, quedará junto al mío para que otros docentes comparen equipos.

**Conflictos de interés.** Trabajé en Talentum entre 2021 y 2022 en la primera versión del Tumlab; ya no tengo vínculo con Talentum ni con Lenovo y me limito a información ya publicada. El bot comercial que menciono en el laboratorio maker pertenece a [Somos Kuenta](https://somoskuenta.com), empresa que cofundé y que no tiene relación con esta estación.

*Las opiniones son personales y no representan a mi empleador.* Borrador asistido por Claude Opus 5.5 y Gemini 4 Hydrogen, diciembre de 2026; contenido, datos y conclusiones revisados por el autor.
