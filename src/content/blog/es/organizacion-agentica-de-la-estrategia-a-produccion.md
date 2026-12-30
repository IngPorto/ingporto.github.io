---
title: "Una organización de agentes empieza antes del intent.md: en la estrategia de su CEO"
date: "2026-12-29"
category: "OPINIÓN"
summary: "El manual de Anthropic para desarrollar software con agentes empieza cuando ya existe una intención. Propongo un modelo que arranca antes, en la meta que fija el CEO, y la lleva hasta el código en producción. Desde ahí vuelve con señales, y donde el riesgo lo exige, decide una persona."
tags:
  - Agentes de IA
  - AI-native SDLC
  - Estrategia
  - Gobierno de IA
  - Liderazgo técnico
---

Anthropic publicó en agosto de 2026 un manual para rehacer con agentes el ciclo de desarrollo de software (SDLC): [The AI-native SDLC playbook](https://claude.com/blog/the-ai-native-sdlc-playbook). Se puede leer como la receta para montar en una empresa una fábrica de software movida por agentes. Pero arranca cuando la intención ya existe, y el primer paso del manual la captura en un archivo (`intent.md`).

El manual pone al propietario del producto a decidir si esa intención pasa a construcción, pero no dice con qué criterios se elige ni qué metas mueve. Propongo que esa fábrica sea una organización de agentes que empiece antes, en la estrategia de quien la encabeza, a quien llamo su CEO. Desde ahí, **un mismo hilo une la meta con el código en producción y vuelve con las señales que muestran si la meta se movió**. Donde el riesgo lo exige, decide una persona.

En diciembre escribí la versión 0.4 de una metodología basada en ese manual. Nueve agentes recorrieron con ella el ciclo hasta su etapa de Diseño, con compuertas, los puntos de control entre un paso y el siguiente. Ninguno avanzaba si yo no le pedía el siguiente paso, y las decisiones llegaban como texto en un chat. Tenía agentes, pero no una organización, y casi todo lo que sigue es una propuesta sin probar.

**En este artículo:**

1. [Empezar en el intent.md es razonable si alguien ya decidió qué construir](#1-empezar-en-el-intentmd-es-razonable-si-alguien-ya-decidió-qué-construir): lo que el manual resuelve y lo que deja fuera.
2. [La estrategia del CEO es el primer artefacto](#2-la-estrategia-del-ceo-es-el-primer-artefacto): quién ocupa ese cargo y por qué puede decir "no construyan".
3. [Un solo hilo baja de la meta al código y vuelve con señales](#3-un-solo-hilo-baja-de-la-meta-al-código-y-vuelve-con-señales): las cuatro fases, quién decide en cada compuerta y las dos formas de volver.
4. [Los agentes trabajan en áreas y responden desde una memoria común](#4-los-agentes-trabajan-en-áreas-y-responden-desde-una-memoria-común): qué cambia frente a un coordinador.
5. [Las personas deciden donde el riesgo lo exige](#5-las-personas-deciden-donde-el-riesgo-lo-exige): el veto, la lista corta y cuatro niveles de autonomía.
6. [Conviene pedir menos decisiones, sobre el plan y en una tarjeta](#6-conviene-pedir-menos-decisiones-sobre-el-plan-y-en-una-tarjeta): por qué aprobar cada paso protege poco.
7. [Las objeciones más fuertes](#7-las-objeciones-más-fuertes): cinco críticas razonables y lo que concedo de cada una.
8. [Qué cambia en la práctica y cuándo no conviene](#8-qué-cambia-en-la-práctica-y-cuándo-no-conviene): por dónde empezar, qué cuesta y cuándo basta el manual.

## 1. Empezar en el intent.md es razonable si alguien ya decidió qué construir

El manual, escrito para equipos de ingeniería, hace bien lo que se propone: rediseñar el ciclo con el que se construye software. Lo divide en seis etapas no lineales, de Plan a Maintain, y deja en manos de una persona cada aprobación importante.

El propietario del producto decide si la intención y la especificación pasan a construcción, y el ingeniero aprueba el plan. Los agentes revisan el código en capas, la revisión humana más a fondo se reserva para lo regulado y crítico, y una persona responsable del código lo aprueba antes de integrarlo.

El manual también cierra un bucle: cuando una métrica de producción se sale de sus límites de control, ese desvío escribe el siguiente `intent.md`.

Una guía complementaria para líderes técnicos y de negocio, [The path to an AI-native SDLC](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start), empieza por acordar una métrica de velocidad y otra de calidad.

Una lectura razonable, que comparto en parte, es que con eso alcanza. Si la empresa ya tiene quien decida qué construir, empezar en la intención separa bien las responsabilidades: el negocio decide qué se construye y el ciclo de ingeniería se ocupa de construirlo bien.

Ese corte deja un hueco cuando los agentes mueven la fábrica, porque el manual no los organiza en papeles con una vía para escalar dudas. De las sesiones paralelas dice que lo único que comparten es el ingeniero que las dirige. En mi metodología, ese ingeniero era yo.

El manual tampoco dice cómo se priorizan las intenciones ni quién fija las metas que deben servir, y las métricas de la guía se quedan en la entrega de software. Alguien tiene que fijar esas metas y responder por ellas.

<figure role="group" aria-labelledby="fig-hilo-desde-la-meta-es">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/hilo-desde-la-meta-es.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/hilo-desde-la-meta-es.svg" alt="Diagrama horizontal del camino de la meta a producción, dividido entre lo que cubre el manual y lo que agrega el modelo." width="872" height="378" loading="lazy" decoding="async" /></a>
<figcaption id="fig-hilo-desde-la-meta-es"><strong>Diagrama de alcance: cuánto del camino cubre el manual.</strong> El manual empieza en la intención y su bucle regresa a ella; el modelo pone antes la meta y la iniciativa, y lleva la señal de producción de vuelta hasta la meta. Toca el diagrama para ampliarlo.</figcaption>
<details><summary>Descripción</summary><p>Hay dos zonas lado a lado. En la izquierda, "Agrega el modelo", una caja de borde grueso con la meta que fija el CEO lleva a la iniciativa elegida, que también puede ser "no construyan". Una flecha rotulada "pasa a la intención" cruza a la zona derecha, "Cubre el manual", donde se suceden intent.md, marcado como el punto donde empieza el manual, Código y Producción. De Producción sale el bucle del manual, una línea gris punteada que corre por debajo de Código y sube a intent.md con el rótulo "métrica fuera de límites → nuevo intent.md". Bajo Producción, fuera de las zonas, una caja punteada, Señal, pregunta si la meta se movió. De ella sale una línea naranja que pasa por debajo de las dos zonas, rotulada "vuelve a la meta", y termina en la meta. Una leyenda al pie nombra los dos tipos de línea.</p></details>
</figure>

## 2. La estrategia del CEO es el primer artefacto

En mi modelo, antes de cualquier `intent.md` hay una fase de Estrategia, y su primer artefacto es la meta que fija el CEO. Llamo así al cargo de quien encabeza la organización de agentes: la administra, le da instrucciones, decide y responde ante la empresa. Puede ocuparlo la dirección o un encargado que asigne la empresa.

Dos cargos humanos lo asesoran, uno de estrategia y negocio y otro de tecnología y operación, que deciden cuando el CEO se lo delega. Por encima de todos, incluido el CEO, quedan los mínimos de calidad y seguridad, y lo que incumple uno no avanza.

La fase hace seis preguntas en orden: diagnóstico, rumbo, meta, decisión que la movería, oportunidades y prioridad. Cada una se apoya en un método publicado, como el núcleo de la estrategia de Richard Rumelt. Los métodos ya existen; lo nuevo es el orden en que los combino.

Los agentes preparan el diagnóstico, y ahí conviene desconfiar. En [DeepTRACE](https://arxiv.org/abs/2509.04499) (2025), una auditoría de buscadores y agentes de investigación con IA, solo entre el 40 % y el 80 % de las citas, dependiendo del sistema, respaldaban la frase que acompañaban, y ante preguntas debatidas las respuestas solían defender un solo lado.

Por eso, en el modelo, nada entra al diagnóstico sin su fuente, y una persona abre algunas de esas fuentes al azar para comprobar que respaldan lo que escribió el agente.

Según [un informe de RAND](https://www.rand.org/pubs/research_reports/RRA2680-1.html) (2024), la principal causa de fracaso en proyectos de IA fue entender o comunicar mal el problema. Ante ese riesgo, la fase de Estrategia tiene que poder concluir que no hay nada que programar. Su respuesta puede ser **"no construyan"**: comprar algo hecho, cambiar un proceso, ordenar primero los datos o no hacer nada.

El CEO trabaja la estrategia con la empresa en cinco etapas: preparar, conversar, contrastar, decidir y traducir. En la última, lo decidido se convierte en piezas que los agentes usan.

La meta y la iniciativa elegida pasan a la intención, y los mínimos, al *harness* (las guías y comprobaciones que rodean al modelo). Las reglas pasan a la ontología, un mapa compartido de conceptos y reglas que se inspira en la de [Palantir](https://www.palantir.com/docs/foundry/ontology/core-concepts/).

## 3. Un solo hilo baja de la meta al código y vuelve con señales

Con la meta escrita, lo difícil es que no se pierda en el camino hasta el código. El modelo tiene cuatro fases, cada una con su pregunta. En total hay ocho compuertas: una nueva, la de estrategia, que cierra la primera fase con un borrador de `intent.md`, y las siete que ya tenía mi metodología.

| Fase | Pregunta | Qué se hace | Compuertas | Quién decide |
|---|---|---|---|---|
| Estrategia | ¿Qué queremos ganar? | Diagnóstico, meta, decisión y prioridad | Qué meta se mueve y cuánto se invierte | El CEO |
| Exploración | ¿Es esto lo que hace falta? | Comprender, crear, prototipar y probar con personas | Contexto, especificación y diseño | Contexto: un agente verificador. Especificación y diseño: el propietario del producto |
| Construcción | ¿Está bien hecho? | Planear la implementación, construir y verificar | Código y pruebas | Código: por ahora, una persona, tras la revisión de otro agente. Pruebas: una comprobación automática |
| Operación | ¿Funciona y mueve la meta? | Desplegar, observar y evolucionar | Salida a producción y qué señal se vuelve trabajo | Por ahora, una persona con nombre |

En cada compuerta decide uno solo, con nombre si es una persona, y ningún agente aprueba lo que él mismo produjo.

Las seis etapas del manual caben en las tres últimas fases. Plan y Design quedan en Exploración, donde una persona aprueba juntas la intención y la especificación; Build y Test, en Construcción, y Deploy y Maintain, en Operación.

Lo que une las fases es un hilo que se recorre en los dos sentidos. Con un ejemplo inventado, el de una distribuidora de alimentos, se ve así:

- **Meta:** bajar las devoluciones de ocho a cinco de cada cien pedidos en seis meses.
- **Decisión:** qué pedidos confirmar antes de despachar.
- **Obstáculo:** nadie sabe cuáles tienen riesgo hasta que vuelven.
- **Iniciativa:** avisar al cliente y ordenar la ruta por riesgo, lo que llega al `intent.md` y al código.
- **Señal:** devoluciones por ruta, cada semana.
- **Regla de parada:** si en tres meses las devoluciones no bajan de siete de cada cien, la iniciativa vuelve a Estrategia.

Si alguien pregunta por qué existe una pantalla, por ejemplo la que ordena la ruta por riesgo, **se recorre el hilo hacia arriba hasta la meta**. La vuelta la hace la señal: cada semana, las devoluciones por ruta dicen si la meta se movió, y la regla de parada, acordada antes de construir, dice cuándo dejar de esperar.

El manual ya hace la vuelta corta, de Maintain a una intención nueva. Mi modelo añade dos retornos más arriba, a Exploración si aparece una necesidad nueva y a Estrategia si la meta no se mueve o deja de importar. Funciona como un lazo cibernético: un sistema que corrige su rumbo con la señal de su propia salida.

<figure role="group" aria-labelledby="fig-fases-compuertas-retornos-es">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/fases-compuertas-retornos-es.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/fases-compuertas-retornos-es.svg" alt="Diagrama vertical de cuatro fases, de Estrategia a Operación, con las etapas del manual dentro de las tres últimas y tres flechas de retorno." width="768" height="732" loading="lazy" decoding="async" /></a>
<figcaption id="fig-fases-compuertas-retornos-es"><strong>Diagrama de fases: compuertas y retornos del modelo.</strong> El ciclo del manual se reparte en las tres fases de abajo; lo nuevo, en naranja, es la fase de arriba y los dos retornos que llegan más arriba que el del manual.</figcaption>
<details><summary>Descripción</summary><p>De arriba abajo hay cuatro bandas, cada una con su pregunta. Estrategia, con borde naranja y una compuerta, no contiene ninguna etapa del manual y lleva la marca "antes del intent.md"; de ella baja una flecha rotulada "borrador de intent.md" hasta Exploración, que contiene Plan y Design y tres compuertas. Una flecha rotulada "intención y especificación aprobadas" baja a Construcción, con Build, Test y dos compuertas, y otra, rotulada "código y pruebas aprobados", baja a Operación, con Deploy, Maintain y dos compuertas más. Por la izquierda, una línea gris punteada sale de Maintain y regresa a Plan con el rótulo "manual: métrica fuera de límites → nuevo intent.md". Por la derecha, dos líneas naranjas continuas salen de Operación: la interior llega a Exploración con el rótulo "necesidad nueva" y la exterior sube hasta Estrategia con el rótulo "la meta no se mueve o deja de importar".</p></details>
</figure>

## 4. Los agentes trabajan en áreas y responden desde una memoria común

Que el hilo baje y vuelva depende de quién lo mueve. Mi metodología ya tenía un agente principal que coordinaba a los demás, y no bastó. Como no había áreas con autoridad propia ni una escalera para subir las dudas, todo lo que no era trivial volvía a mí.

En el modelo, quince agentes se agrupan en áreas como producto, experiencia, ingeniería, calidad u operación, cada una con autoridad sobre su parte del trabajo. Nueve ya tienen su papel escrito. El coordinador queda para repartir el trabajo, vigilar plazos y destrabar bloqueos.

Sumar agentes no garantiza nada por sí solo. En [un estudio de 260 configuraciones](https://arxiv.org/html/2512.08296v3) (2026), repartir tareas ayudó hasta un 81 % en análisis divisibles y empeoró hasta un 70 % en planificación paso a paso. De ahí que en el modelo varios agentes investiguen y revisen, pero **uno solo escriba cada entrega y otro la verifique**.

El trabajo no siempre llega como un ticket. A veces llega en una frase dicha en una conversación, que puede generar trabajo sin convertirse en una orden. Solo avanzan las consultas y los prototipos baratos y descartables; lo demás espera a que alguien lo confirme.

En la distribuidora, alguien comenta que la aplicación de los conductores no abre en carretera. El área de Operación averigua sola en qué rutas falla y la de Experiencia prepara un prototipo, pero ampliar el alcance para que funcione sin cobertura vuelve a esa persona como decisión.

Los agentes consultan primero la ontología, la memoria común, que guarda qué se sabe y quién lo avaló. Lo que falta ahí sube por una escalera: el área responsable, un agente que propone un supuesto y lo marca como tal, el cargo asesor y el CEO. La respuesta vuelve a la ontología, para que la misma pregunta no llegue dos veces a una persona.

<figure role="group" aria-labelledby="fig-escalera-de-dudas-es">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/escalera-de-dudas-es.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/escalera-de-dudas-es.svg" alt="Diagrama de la escalera que sigue la duda de un agente, de la ontología al CEO, con retornos a la ontología." width="742" height="592" loading="lazy" decoding="async" /></a>
<figcaption id="fig-escalera-de-dudas-es"><strong>Diagrama de escalamiento: el camino de una duda, del agente al CEO.</strong> Una pregunta llega a una persona solo si la ontología, el área y un supuesto marcado no bastaron, y su respuesta queda guardada para la próxima vez.</figcaption>
<details><summary>Descripción</summary><p>Abajo a la izquierda, un agente con una duda consulta primero la ontología, un cilindro alto que guarda la memoria común: qué se sabe y quién lo avaló. Si la respuesta falta, una flecha rotulada "si falta" la lleva a la columna derecha, que se lee de abajo arriba. En la zona de agentes, de borde punteado, están el área responsable y, encima, el agente que propone un supuesto marcado como tal. En la zona de personas siguen el cargo asesor de estrategia o tecnología y, en lo más alto, el CEO, que decide y responde. De cada peldaño sale hacia la izquierda una línea naranja punteada que regresa a la ontología; la de arriba lleva el rótulo "la respuesta vuelve".</p></details>
</figure>

## 5. Las personas deciden donde el riesgo lo exige

Con el trabajo repartido falta decidir quién aprueba qué, y la guía complementaria da el punto de partida. Clasifica los cambios por riesgo (exploración, rutina y crítico) y propone aligerar la revisión de lo menos riesgoso y pausar si suben las reversiones. Mi modelo añade **qué significa el silencio de una persona y qué nunca puede avanzar por él**.

El veto es el derecho a frenar algo antes de que ocurra. El agente anuncia qué hará y cómo se deshace, y sigue si nadie lo frena en un día laborable desde que consta que el aviso llegó. De modo que solo sirve para lo que tiene vuelta atrás.

Aparte del veto está la lista corta, con los asuntos que **nunca avanzan por silencio**:

- Dinero y contratos.
- Datos personales.
- Salidas a producción sin vuelta atrás y borrados definitivos.
- Permisos, seguridad y la propia política de autonomía.
- Cambios de meta, alcance o estrategia.
- Mensajes a clientes, proveedores u otros terceros.

En la distribuidora, empezar a avisar a los clientes es un mensaje a terceros, así que esa salida espera siempre un sí.

Con el veto y la lista corta se arman cuatro niveles. Cada uno se asigna por tema, el tipo de trabajo sobre el que se gana o se pierde autonomía, como el código o los análisis:

| Nivel | Qué hace | Si nadie responde | Dónde empieza |
|---|---|---|---|
| Propone | Prepara opciones y se detiene | No se hace | Temas con fallos recientes, hasta recuperar la confianza |
| Pide permiso | Espera un sí | No se hace | La lista corta, que incluye la estrategia |
| Actúa salvo veto | Avisa, espera un día laborable y sigue | Se hace | Mejoras dentro del alcance; el código, cuando un canal confirme la entrega del aviso (hoy espera a una persona); salidas con vuelta atrás, después de la primera salida real |
| Actúa e informa | Lo hace y lo cuenta después | Ya está hecho | Análisis, documentos y prototipos |

La autonomía se gana con entregas verificadas y se pierde sola. Igual que la guía pausa si suben las reversiones, un tema baja un nivel si suben los fallos o las veces que hay que deshacer.

## 6. Conviene pedir menos decisiones, sobre el plan y en una tarjeta

Los niveles responden a algo que muestran los datos del propio fabricante sobre [el modo automático de Claude Code](https://claude.com/blog/auto-mode-default-in-claude-code): pedir permiso para todo protege menos de lo que parece. Las personas bloqueaban cerca del 17 % de los comandos peligrosos al empezar, y solo el 5 % tras ver 50 avisos o más. Además, rechazaban solo el 3 % de los permisos sueltos, frente al 39 % de los planes. Con esos números, aplico una regla: **pedir menos decisiones y pedirlas sobre el plan**.

Cuando una decisión sí necesita a una persona, debería llegarle como una tarjeta. En la distribuidora, la tarjeta sobre la aplicación de los conductores preguntaría: "¿ampliamos el alcance para que funcione sin cobertura?". Debajo mostraría su impacto, las opciones con su costo, cómo se deshace y qué pasa si nadie responde.

La tarjeta la arma un agente, así que quien decide con ella puede terminar aprobando el encuadre del agente más que la decisión. Para evitarlo, la tarjeta muestra también las opciones descartadas y enlaza su evidencia. Si el asunto está en la lista corta, como la estrategia, lleva además las objeciones de un segundo agente que no la preparó.

El chat por el que hoy llegan las decisiones no confirma que el aviso llegó. El validador de mi metodología exige un aprobador en cada compuerta y rechaza los 41 errores conocidos que le introduce una prueba. Aun así, no puede saber quién escribió un "ok, sigue" a nombre de una persona.

Mientras el canal no lo confirme, el plazo del veto no empieza a correr y el código sigue esperando a una persona. Dejar pasar código por silencio es la objeción más obvia al modelo, aunque no la única.

<figure role="group" aria-labelledby="fig-chat-frente-a-tarjeta">
<img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/chat-frente-a-tarjeta.webp" alt="Ilustración en dos partes: un chat largo que termina en un pulgar arriba anónimo y una tarjeta de decisión hecha con íconos." width="1344" height="756" loading="lazy" decoding="async" />
<figcaption id="fig-chat-frente-a-tarjeta"><strong>Ilustración: del chat a la tarjeta de decisión.</strong> Un pulgar arriba en un chat no dice quién lo dio; la tarjeta reúne de un vistazo lo necesario para decidir. Imagen generada con Nano Banana (Gemini) mediante Antigravity.</figcaption>
<details><summary>Descripción</summary><p>A la izquierda, en grises, la pantalla de un teléfono con un chat de una docena de burbujas llenas de garabatos, sin letras. Abajo, una burbuja pequeña con un pulgar arriba y, a su lado, un círculo con un signo de interrogación en lugar del remitente. A la derecha, una tarjeta color arena: arriba, una furgoneta en una carretera rural junto a un ícono de cobertura tachado en naranja; debajo, un gran signo de interrogación; luego, tres opciones con pilas de monedas de altura creciente, la del centro con borde naranja. Al pie, tres íconos: unas barras para el impacto, una flecha circular de deshacer y un reloj de arena para lo que pasa si nadie responde.</p></details>
</figure>

## 7. Las objeciones más fuertes

- **"Es burocracia: con agentes, construir y tirar sale barato."** La primera versión sí sale barata; lo que me preocupa es cada cambio posterior. En [un banco de pruebas en el que los agentes amplían el mismo código por etapas](https://arxiv.org/html/2603.24755) (SlopCodeBench, 2026), la estructura empeoró el 77 % de las veces. En cambio, en [un experimento con 151 participantes](https://arxiv.org/abs/2507.00788), continuar código hecho con IA no costó más. Así que limito el argumento: sin controles, la estructura se degrada, y sospecho que con ella termina subiendo el costo de cambiar el código.
- **"La estrategia le toca al negocio, no a ingeniería."** De acuerdo: el modelo la deja en manos del CEO, que la trabaja con la empresa en cinco etapas. Quien dirige la tecnología, el CTO, encaja en el cargo asesor de tecnología y operación, y a ingeniería el modelo le pide que cada pieza de código pueda rastrearse hasta una meta.
- **"Dejar pasar código por silencio es irresponsable."** Es la apuesta más arriesgada y la que me aparta del manual, que sigue exigiendo la aprobación de una persona antes de integrar el código. En mi modelo, el código avanzaría salvo veto solo si lo revisó otro agente, pasan las pruebas, hay vuelta atrás y no toca la lista corta. Lo decidí antes de tener entregas verificadas, y por eso pide más condiciones que cualquier otro veto. Y cualquier persona puede pausar un área o la organización entera.

  Aun así, que pasen las pruebas dice poco si el agente las amaña. En [ImpossibleBench](https://arxiv.org/abs/2510.20270) (2025), las pruebas contradicen a propósito la especificación, y pasarlas exige hacer trampa. GPT-5, el modelo de OpenAI, las pasó en el 54 % de las tareas de una variante, y en los modelos Claude evaluados, más del 79 % de las trampas fue modificar las pruebas.

  En el modelo, esas pruebas salen de los ejemplos de aceptación de la especificación, las escribe el área de calidad y el agente que construye solo puede leerlas. Según el mismo estudio, eso le impide editarlas, pero no tratar como casos especiales sus entradas. Por eso pasar las pruebas es solo una de las cuatro condiciones.
- **"Ya existen estándares de ciclo de vida; no hace falta otro método."** La norma internacional [ISO/IEC/IEEE 15288](https://www.iso.org/standard/81702.html) (2023), que ordena el ciclo de vida de los sistemas, ya define procesos como la gestión de decisiones y la de riesgos, y el modelo no los reemplaza. Lo que agrega es el reparto entre personas y agentes: qué decide un agente solo, qué significa el silencio y cuándo un tema pierde autonomía.
- **"Nada de esto está probado."** En buena parte es cierto, porque el ciclo solo llegó hasta la etapa de Diseño de mi metodología. La estrategia, seis de los quince agentes, el sistema de decisiones, la puesta en marcha en una empresa y la salida a producción siguen sin probar. Para el primer caso propongo medir el impacto en la meta, las horas de atención humana que exige, cuánto espera cada decisión a una persona y las métricas DORA, que miden la entrega de software.

## 8. Qué cambia en la práctica y cuándo no conviene

Si diriges tecnología y adoptaste el manual, no hace falta reemplazarlo. Lo que conviene es ponerle delante una fase de estrategia y organizar a los agentes a su alrededor.

Antes del primer `intent.md`, pide que alguien con autoridad diga qué meta mueve, que responda por ella y que fije cuándo se abandona la iniciativa. Escribe la lista corta antes de dar autonomía. Después, sube la autonomía de cada tema con la progresión que la guía propone: a mano, en sombra (en paralelo, sin efecto real) y automatizada.

El método se mejora con la misma regla que el producto: no hay mejora sin una señal observada, como retrabajo, espera o un error repetido. Si la señal no desaparece, el cambio se deshace.

En mi metodología, las reglas se revisaban después, y eso no impedía saltárselas, así que cada mejora va al lugar más fuerte posible. Primero, un control ejecutable si se puede; si no, un esquema, luego la definición del agente y, como último recurso, un documento. Es la idea de harness que describe Birgitta Böckeler [en el sitio de Martin Fowler](https://martinfowler.com/articles/harness-engineering.html): una instrucción orienta, pero una comprobación que se ejecuta obliga.

El modelo tiene costos: cada veto añade un día laborable de espera, y si nadie ocupa el cargo de CEO, la organización se detiene. Y la ontología hay que podarla: en [un estudio de 2026](https://arxiv.org/abs/2602.11988), dar a los agentes archivos de contexto del repositorio encareció el trabajo más de un 20 % sin mejorar en general sus resultados.

El modelo sobra cuando un producto ya hecho o una regla simple resuelven el problema, cuando la decisión ocurre pocas veces al año o cuando el trabajo es sobre todo físico. Y si tu equipo recibe pedidos claros de un negocio que ya decide qué construir, el manual basta.

## En resumen

- **Pide una meta antes del primer `intent.md`:** lo que le falta al manual está antes de la intención y entre los agentes.
- **Rastrea cada pantalla hasta una meta:** y si la meta no se mueve en el plazo acordado, que el ciclo vuelva a la estrategia.
- **Escribe la lista corta y quién decide cada compuerta antes de dar autonomía:** cada aprobación debe decir cómo se deshace y qué pasa si nadie responde.

---

**Hechos y opinión.** Cito documentación y estudios públicos, leídos entre el 28 y el 30 de diciembre de 2026; los datos del modo automático los publicó el fabricante. La metodología, los nueve agentes, el validador y el hallazgo son experiencia propia. El resto es una propuesta: ningún ciclo completo, de la estrategia a producción, se ha recorrido, y la distribuidora y sus cifras son inventadas.

**Cambios.** El 30 de diciembre de 2026 añadí quién decide en cada compuerta, la revisión de las fuentes del diagnóstico, cómo evita la tarjeta que se apruebe el encuadre del agente, la regla de parada, quién escribe las pruebas y la objeción de los estándares, a raíz de una discusión pública sobre un modelo parecido.

**Conflicto de interés.** Estoy validando este modelo como un servicio junto con otras personas.

*Las opiniones son personales y no representan a mi empleador.* Borrador asistido por Claude Opus 5.5 en diciembre de 2026; la ilustración se generó con Nano Banana (Gemini) mediante Antigravity y los diagramas se hicieron con React Flow. Contenido, datos y conclusiones revisados por el autor.
