---
title: "Cómo sumar IA a una estación educativa sin internet: un modelo pequeño detrás de Nginx"
date: "2026-12-13"
category: "GUÍA PRÁCTICA"
summary: "Un modelo pequeño puede correr sin internet como un servicio más de una estación escolar, pero sin GPU atiende a pocos estudiantes a la vez. Probé Gemma 4 E2B sin GPU: acertó 4 de 5 preguntas de colegio, y con cuatro estudiantes conectados a la vez el último esperó casi minuto y medio."
tags:
  - IA local
  - Educación rural
  - Ollama
  - Gemma
  - Docker
---

**En 2022, el 64,7 % de las sedes educativas rurales de Colombia que tenían algún equipo o servicio TIC no tenía internet.** Así lo reporta el [DANE en su boletín de Educación Formal 2022](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf). En las sedes urbanas, la cifra era 7,6 %. Según una gráfica del [Informe 98 del LEE de la Javeriana](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf), en Chocó el 89,8 % de las sedes rurales no tenía internet; en Nariño, el 84,8 %.

**Una escuela sin internet puede usar IA sin depender de la nube.** Una estación offline (un punto de acceso Wi-Fi, un proxy inverso y servicios en contenedores) puede servir un modelo de lenguaje pequeño como un servicio más. El costo es la espera: sin GPU atiende a pocos estudiantes a la vez, y el modelo se elige según el hardware disponible.

**En 2022 construí en Talentum la base técnica de la primera versión del Tumlab**: contenedores, Nginx y un *hotspot* para que los estudiantes se conectaran sin internet. En diciembre de 2026 monté y medí la capa de IA en mi equipo, con Gemma 4 E2B. La capa de IA que propongo es nueva y usa piezas de código abierto. Del Tumlab cuento solo lo que ya es público: mi CV y la nota de prensa de TintaTIC.

**Antes de empezar**
- Se asume: Docker y nociones de red local (Wi-Fi, DHCP, DNS).
- Probado con: Ollama 0.40.19, Nginx 1.27 y el modelo `gemma4:e2b`, solo CPU, con un límite de 4 núcleos y 8 GB. Verificado el 2026-12-13.
- Código: [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38).

**En este artículo:**
1. [La estación es una red local que funciona sin internet](#1-la-estación-es-una-red-local-que-funciona-sin-internet): la arquitectura base, sin internet.
2. [Empieza por el objetivo de aprendizaje](#2-empieza-por-el-objetivo-de-aprendizaje): cada servicio responde a una necesidad del docente.
3. [Elige el modelo por la memoria que tienes](#3-elige-el-modelo-por-la-memoria-que-tienes): tres candidatos y por qué Gemma 4 E2B.
4. [Monta el modelo como un contenedor más detrás del proxy](#4-monta-el-modelo-como-un-contenedor-más-detrás-del-proxy): el compose y el Nginx.
5. [Dale herramientas acotadas: el modelo como enrutador](#5-dale-herramientas-acotadas-el-modelo-como-enrutador): 5 de 5 llamadas correctas.
6. [Verifica que funciona y mide la fila](#6-verifica-que-funciona-y-mide-la-fila): velocidad, memoria y espera.
7. [El docente revisa: el modelo se equivocó en fracciones](#7-el-docente-revisa-el-modelo-se-equivocó-en-fracciones): compromisos y cuándo no hacerlo.

## 1. La estación es una red local que funciona sin internet

**El aula se conecta a un punto de acceso Wi-Fi propio, y un proxy reparte el tráfico entre servicios en contenedores.** Internet solo hace falta para descargar contenidos y actualizaciones.

**Así lo monté en 2022.** El servidor hacía de router: creaba su propia red Wi-Fi, le daba una dirección a cada equipo (DHCP) y resolvía los nombres de los servicios (DNS). Los estudiantes entraban desde portátiles y tabletas a un hub web. Nginx, como proxy inverso, enviaba cada ruta a un servicio en un contenedor Docker sobre Linux.

**El hardware puede ser modesto.** Según una nota de [TintaTIC de noviembre de 2022](https://tintatic.com/tumlab-iniciativa-para-que-ninos-del-campo-mejoren-su-educacion/), el Tumlab «se integra por microservidores conectados a bancos de energía». Eso sugiere que un equipo pequeño con batería puede servir contenidos sin conexión; no medí el consumo.

<figure role="group" aria-labelledby="fig-estacion-contenedores-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/estacion-contenedores-es.svg" alt="Diagrama de contenedores de una estación educativa offline con un modelo de IA detrás de Nginx." width="1227" height="591" loading="lazy" decoding="async" />
<figcaption id="fig-estacion-contenedores-es"><strong>Diagrama de contenedores (C4): estación educativa offline.</strong> El modelo es una ruta más del proxy: no cambia el resto de la estación. La capa de IA (borde punteado) es la propuesta de 2026; el resto es la arquitectura base con piezas de código abierto.</figcaption>
<details><summary>Descripción</summary><p>Los portátiles y tabletas del aula se conectan por Wi-Fi al punto de acceso de la estación, que asigna direcciones (DHCP) y resuelve nombres (DNS) sin internet. Nginx, como proxy inverso, envía cada ruta por HTTP a un servicio en contenedor: el hub web, Kiwix con Wikipedia offline, Kolibri, Moodle con H5P y, en la ruta /ia/, Ollama con el modelo Gemma 4 E2B, marcado con borde punteado como la capa nueva de 2026.</p></details>
</figure>

## 2. Empieza por el objetivo de aprendizaje

**Cada servicio de la estación debe responder a una necesidad que el docente nombra en su vocabulario.**

**En 2022 trabajé con 3 educadoras líderes**, cada una con más de 10 años de experiencia y un equipo de 3 educadoras. Ellas hablaban de malla curricular, objetivos y retos de aprendizaje. Mi trabajo era traducir eso a recursos que funcionaran sin internet.

| Necesidad (en palabras del docente) | Recurso offline | Cómo funciona sin internet |
|---|---|---|
| Aprender fracciones | Simulaciones de PhET («Fractions: Intro») y GeoGebra | La [app de PhET](https://phet.colorado.edu/en/help-center/running-sims/android) (Android, USD 0,99 por equipo) «allows native offline use of all the HTML5 sims»; las [apps instaladas de GeoGebra](https://www.geogebra.org/download) también funcionan sin conexión |
| Laboratorios de química y física donde no los hay | Simulaciones de PhET | Igual que arriba |
| Acceso a repositorios y bibliotecas | Wikipedia offline con [Kiwix](https://kiwix.org/) | Kiwix lleva el conocimiento libre «where the Internet is not» |
| Cursos y actividades interactivas | [Kolibri](https://learningequality.org/kolibri/), Moodle con [H5P](https://h5p.org/) | Kolibri está diseñado para aprender «without the Internet»; H5P tiene *plugin* para Moodle |



## 3. Elige el modelo por la memoria que tienes

**Revisé tres modelos pequeños con licencia abierta y elegí Gemma 4 E2B.** En CPU, el proceso del modelo ocupó unos 4,7 GiB, y el contenedor completo, 7,33 de los 8 GiB del límite. No lo medí junto a Kiwix, Kolibri o Moodle; con 8 GB, calculo que el margen es justo.

| Modelo | Licencia | Tamaño | Idiomas | Herramientas | Razonamiento |
|---|---|---|---|---|---|
| [Gemma 4 E2B](https://ai.google.dev/gemma/docs/core/model_card_4) | Apache 2.0 | 2,3B efectivos (5,1B con *embeddings*) | 35+ listos para usar | Nativas | Configurable |
| [Qwen3.5 2B](https://huggingface.co/Qwen/Qwen3.5-2B) | Apache 2.0 | 2B | 201 idiomas y dialectos | Sí | Apagado por defecto |
| [Phi-4-mini-instruct](https://huggingface.co/microsoft/Phi-4-mini-instruct) | MIT | 3,8B | No lo revisé | Sí | — |

**Elegí Gemma 4 E2B por dos razones.** Las fichas de Gemma y de Qwen declaran uso de herramientas; elegí Gemma para medir primero, y en mi prueba respondió y eligió herramientas en español sin ajustes. Qwen3.5 2B es más pequeño en total (2B frente a 5,1B con *embeddings*), pero no lo medí. Phi-4-mini es más grande y sus datos públicos llegan solo a junio de 2024.

**No comparé los tres en mi equipo.** Solo medí Gemma 4 E2B; las cifras de los otros dos son las de sus fichas. Si tu equipo tiene menos memoria, conviene repetir la prueba con Qwen3.5 2B.

## 4. Monta el modelo como un contenedor más detrás del proxy

**El modelo es una ruta más del Nginx (`/ia/`), igual que el hub o la Wikipedia offline.** Para la prueba limité el contenedor a 4 núcleos y 8 GB, sin GPU, para simular un mini PC.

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

**El proxy no guarda la respuesta en búfer**, para que el estudiante vea el texto mientras se genera.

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

**Descarga el modelo una vez, con internet**, y después la estación funciona sin conexión:

```bash
docker compose up -d
docker compose exec ollama ollama pull gemma4:e2b
curl -s http://localhost:8088/ia/api/version
```

Salida esperada:

```text
{"version":"0.40.19"}
```

## 5. Dale herramientas acotadas: el modelo como enrutador

**El modelo no debería orquestar las aplicaciones por su cuenta.** Su papel es entender la pregunta en español y llamar herramientas acotadas que devuelven recursos ya curados. Es una decisión de diseño mía.

**Probé dos herramientas:** `buscar_wikipedia` y `buscar_recurso` (simulaciones y actividades del catálogo del hub). Con 5 peticiones en español, el modelo eligió bien la herramienta 5 de 5 veces. Ante «Necesito una simulación para enseñar fracciones en quinto», llamó a `buscar_recurso` con `{'materia': 'Matemáticas', 'tema': 'fracciones'}`.

<figure role="group" aria-labelledby="fig-secuencia-herramientas-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/secuencia-herramientas-es.svg" alt="Secuencia de una petición en la que el modelo elige la herramienta buscar_recurso." width="1781" height="588" loading="lazy" decoding="async" />
<figcaption id="fig-secuencia-herramientas-es"><strong>Diagrama de secuencia: el modelo como enrutador.</strong> El modelo solo decide qué herramienta llamar y con qué datos; los recursos salen del catálogo curado. En la prueba, el catálogo fue simulado.</figcaption>
<details><summary>Descripción</summary><p>Un docente envía por HTTP a Nginx la petición «Necesito una simulación para enseñar fracciones en quinto». Nginx la pasa a Ollama con dos herramientas declaradas y el razonamiento apagado. El modelo responde con una llamada a buscar_recurso con materia Matemáticas y tema fracciones. La aplicación ejecuta esa búsqueda en el catálogo del hub, que devuelve recursos curados; en la prueba, el catálogo era simulado.</p></details>
</figure>

**La primera corrida, con el razonamiento encendido, me devolvió vacías las 5 preguntas escolares.** El modelo generaba 200 tokens, pero ninguno llegaba al texto, y de las llamadas a herramientas solo acertó 1 de 5. Gemma 4 razona antes de responder, y con ese límite se le acababa el presupuesto pensando. Según la [documentación de Ollama](https://docs.ollama.com/capabilities/thinking), el campo `think: false` lo apaga.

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

**Para Wikipedia offline ya existe una herramienta real; para el catálogo del hub no encontré una equivalente.** [OpenZIM MCP](https://pypi.org/project/openzim-mcp/) conecta un modelo a los archivos de Wikipedia offline de Kiwix (formato ZIM) mediante MCP, un protocolo para darle herramientas a un modelo. En mi prueba, las herramientas eran simuladas: no conecté el modelo a Kiwix ni al catálogo.

**Propongo un laboratorio maker sobre la misma API local.** Todavía no lo he probado en un aula. La idea es que, además de responder preguntas, la estación enseñe a construir con IA a cualquiera que aprenda por su cuenta.

**Son las mismas tareas que hago cuando pongo en producción un bot de ventas:** definir sus herramientas, probarlo con preguntas de respuesta esperada y cerrarle los temas que no debe tocar. Creo que un autodidacta que practica eso tiene un oficio, ya sea para su propio negocio o para un empleo. El laboratorio tendría tres retos, todos sin internet:
- **Escribir una herramienta:** definir `buscar_recurso` y lograr que el modelo la llame bien.
- **Evaluar al modelo:** armar un banco de preguntas con respuestas esperadas y contar los aciertos, como hice en las secciones 5 y 7.
- **Cazar errores:** encontrar fallos como el de las fracciones de la sección 7 y diseñar cómo evitarlos.

## 6. Verifica que funciona y mide la fila

**En CPU, el modelo responde a 6–7,5 tokens por segundo, pero atiende en fila.** Con 4 estudiantes preguntando a la vez, el último esperó 89 segundos.

**Medí tres cosas el 2026-12-13**, con 5 preguntas escolares en español y un límite de 200 tokens por respuesta:
- **Velocidad:** cada respuesta tardó entre 13,8 y 31,0 segundos.
- **Memoria:** el proceso del modelo ocupó unos 4,7 GiB.
- **Concurrencia:** con la configuración por defecto, las peticiones se atienden una tras otra; no probé las opciones de paralelismo de Ollama. Con 2 estudiantes, el último esperó 34,7 s; con 4, 89,2 s.

<figure role="group" aria-labelledby="fig-fila-4-estudiantes-es">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-es.svg" alt="Barras con el tiempo de respuesta de 4 peticiones simultáneas: 23,0, 36,2, 62,3 y 89,2 segundos." width="982" height="339" loading="lazy" decoding="async" />
<figcaption id="fig-fila-4-estudiantes-es"><strong>Gráfico de barras: espera con 4 estudiantes a la vez.</strong> Con 4 estudiantes a la vez, el último espera 89 s: el modelo los atiende en fila. Fuente: medición propia, 2026-12-13, Ollama 0.40.19 sin GPU. <a href="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-es.csv">Datos (CSV)</a>.</figcaption>
<details><summary>Descripción</summary><p>Cuatro peticiones enviadas a la vez al modelo Gemma 4 E2B en CPU. La primera en terminar tardó 23,0 segundos; la segunda, 36,2; la tercera, 62,3, y la última, 89,2. Las peticiones se atienden en fila con la configuración por defecto de Ollama.</p></details>
</figure>

**Problemas comunes**

| Síntoma | Causa probable | Solución |
|---|---|---|
| La respuesta llega vacía | El razonamiento gastó el límite de tokens | Envía `"think": false` o sube el límite |
| El modelo no llama la herramienta | Mismo caso: sin tokens para la llamada | `"think": false` |
| Los estudiantes esperan más de un minuto | Las peticiones van en fila en CPU | Turnos por grupo, o un equipo con GPU |
| La memoria llega al límite | Modelo y servicios compiten por 8 GB | Un modelo más pequeño o más RAM |

## 7. El docente revisa: el modelo se equivocó en fracciones

**Un modelo pequeño puede equivocarse, y en el aula eso lo tiene que atajar el docente.** En mi prueba, 4 de 5 respuestas fueron correctas y claras; la quinta tuvo un error de contenido.

**Le pregunté «¿Por qué 3/4 es mayor que 2/3?»** y respondió que esa afirmación «es incorrecta». Pero 3/4 sí es mayor que 2/3. Es justo el tema que pedían las educadoras en 2022. Un estudiante solo con ese chat aprendería algo falso.

<figure role="group" aria-labelledby="fig-error-fracciones">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/error-fracciones.png" alt="Salida de terminal en la que Gemma 4 E2B afirma que 3/4 no es mayor que 2/3." width="860" height="269" loading="lazy" decoding="async" />
<figcaption id="fig-error-fracciones"><strong>Captura: respuesta del modelo a una pregunta de fracciones.</strong> El modelo niega que 3/4 sea mayor que 2/3, que sí lo es (9/12 frente a 8/12). Texto literal de la salida, recortado. Fuente: prueba propia; repetida el 2026-12-14 con temperatura 0 para mostrar las tildes, y la respuesta coincidió con la del 2026-12-13.</figcaption>
<details><summary>Descripción</summary><p>Pregunta enviada al modelo: «¿Por qué 3/4 es mayor que 2/3? Explícalo con un ejemplo de comida.». El modelo responde que es una pregunta capciosa y que la afirmación de que 3/4 es mayor que 2/3 es incorrecta, lo cual es falso: 3/4 equivale a 9/12 y 2/3 a 8/12. La frase errónea está resaltada. La respuesta se recortó tras el segundo párrafo.</p></details>
</figure>

**Por eso creo que el flujo debe pasar por el docente:** del objetivo de aprendizaje a una lista de recursos o a un borrador de actividad H5P, que el docente revisa antes de llevar al aula.

**El trato es este:** la estación no depende de la conexión ni de un proveedor, y los datos de los estudiantes no salen de la sede. A cambio, un modelo pequeño suele responder peor que uno grande (no lo comparé) y, sin GPU, atiende a pocos estudiantes a la vez.

**Cuándo no hacerlo:**
- **Si la sede ya tiene internet estable**, un servicio en la nube puede ser más simple de mantener.
- **Si nadie va a revisar lo que genera el modelo**, no lo pongas frente a los estudiantes.
- **Si quieres que cada estudiante tenga su propio modelo**, la IA en el navegador con [WebLLM](https://webllm.mlc.ai/docs) usa WebGPU. Con portátiles y tabletas de gama variada, creo que funcionaría en unos equipos y en otros no.

## En resumen

- **Antes de comprar hardware**, decide cuántos estudiantes usarán la IA a la vez: con 4, en CPU, el último esperó 89 s.
- **Antes de abrirla a un salón**, apaga el razonamiento si usas herramientas y prueba el modelo con las preguntas de tu malla.
- **Antes de que llegue a un estudiante**, un docente revisa lo que genera; el modelo falló justo en fracciones. Creo que lo que más va a costar es el tiempo del docente que revisa.
- **Si eres docente:** usa el modelo para ir del objetivo de aprendizaje al recurso, y revisa todo lo que genera.
- **Si eres ingeniero junior:** es el mismo patrón de cualquier servicio web: un contenedor detrás de un proxy.

---

**Método y límites.** Prueba del 2026-12-13 en una sola máquina (AMD Ryzen 5 3600X con Docker Desktop en Windows), limitada a 4 núcleos y 8 GB, sin GPU. Una corrida, 5 preguntas y 5 casos de herramientas: es una muestra pequeña. Las herramientas fueron simuladas. No medí energía ni batería. Docker Desktop no es un mini PC real: repite la prueba en tu hardware.

**Datos.** La cifra nacional es del [boletín EDUC-2022 del DANE](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf) (Tabla 2): 35,3 % de las sedes rurales con TIC tenía internet. Es conservadora, porque excluye las sedes sin ningún bien o servicio TIC. Las cifras por departamento son de la Gráfica 8 del [Informe 98 del LEE de la Universidad Javeriana](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) (julio de 2024). Ese informe se contradice: su texto da 69,4 % nacional y su gráfica, 76,8 %.

**Código.** [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38): compose, Nginx, script de medición y salidas originales de la prueba.

**Conflictos de interés.** Trabajé en Talentum de 2021 a 2022 y participé en la primera versión del Tumlab. Hoy no tengo relación con Talentum ni con Lenovo, socio de Talentum en el Tumlab. Del Tumlab cuento solo lo que es público. El bot de ventas que menciono en la sección 5 es de Somos Kuenta, empresa que cofundé; no tiene relación con esta estación.

*Las opiniones son personales y no representan a mi empleador.* Borrador asistido por Claude Opus 5.5, diciembre de 2026; contenido, datos y conclusiones revisados por el autor.

