---
title: "Adding AI to an offline school station: a small model behind Nginx"
date: "2026-12-13"
category: "PRACTICAL GUIDE"
summary: "A small model can run offline as another service on a school station, though CPU-only hardware serves few students at once. Gemma 4 E2B got four of five school questions right, while four concurrent prompts left the last student waiting nearly 90 seconds."
tags:
  - Local AI
  - Rural education
  - Ollama
  - Gemma
  - Docker
---

In 2022, **64.7% of rural school sites in Colombia that had ICT equipment still lacked internet access**, compared to 7.6% in urban areas, according to the [2022 Formal Education bulletin by DANE](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf), Colombia's national statistics agency. Remote regions faced a deeper gap: a chart in [Report 98 from Javeriana University's Laboratory of Economics of Education (LEE)](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) places offline rural sites at 89.8% in Chocó and 84.8% in Nariño on the Pacific coast.

When cloud connectivity is off the table, a classroom needs a local server running Wi-Fi and a reverse proxy over containerized apps. Inside that offline station, a **small language model can run as just another service**. The constraint is compute: without a GPU, the station serves only a few students at once, and available RAM dictates your model choice.

Back in 2022, at Talentum, I built the base networking and container stack for the first version of **Tumlab**, a portable multimedia station for rural schools. In December 2026, I revisited that open-source pattern on my own machine and added a local AI layer with Gemma 4 E2B to see how well CPU inference holds up.

**Before you start**

- Assumes: basic Docker experience and familiarity with local networking (Wi-Fi, DHCP, DNS).
- Tested with: Ollama 0.40.19, Nginx 1.27, and `gemma4:e2b` on CPU only, capped at 4 cores and 8 GB of RAM (2026-12-13).
- Code: [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38).
- Agent-guided replication: [replication skill](https://github.com/IngPorto/estacion-educativa-ia-offline/blob/main/.claude/skills/replicar-prueba/SKILL.md) (`/replicar-prueba` in Claude Code).

**In this article:**

1. [The station is a local network that works offline](#1-the-station-is-a-local-network-that-works-offline): the Wi-Fi access point, reverse proxy, and containers.
2. [Start from the learning objective](#2-start-from-the-learning-objective): mapping classroom needs to offline software.
3. [Pick the model by the memory you have](#3-pick-the-model-by-the-memory-you-have): evaluating three open-weight models under 4B.
4. [Run the model as another container behind the proxy](#4-run-the-model-as-another-container-behind-the-proxy): the Docker Compose and Nginx setup.
5. [Give it narrow tools: the model as a router](#5-give-it-narrow-tools-the-model-as-a-router): routing to curated content and a maker lab.
6. [Check that it works and measure the queue](#6-check-that-it-works-and-measure-the-queue): token throughput, RAM usage, and wait times.
7. [The teacher reviews: the model got fractions wrong](#7-the-teacher-reviews-the-model-got-fractions-wrong): real mistakes, trade-offs, and when to skip this.

## 1. The station is a local network that works offline

The entire station runs inside the classroom as a self-contained intranet. Students join a local Wi-Fi network and Nginx routes requests to containerized services; external internet is used only beforehand to pull container images, static content packs, and model weights.

In the 2022 setup, the server acted as the router: it broadcast a local Wi-Fi network, leased IP addresses via DHCP, and resolved internal names over DNS. Laptops and tablets opened a central web portal (the content hub), and Nginx forwarded each HTTP route to a Docker container on Linux.

You do not need heavy server hardware either. A [November 2022 TintaTIC article](https://tintatic.com/tumlab-iniciativa-para-que-ninos-del-campo-mejoren-su-educacion/) reported that Tumlab used microservers paired with power banks to reach off-grid schools. That fits a modest mini PC well, provided you validate power draw on your target hardware.

<figure role="group" aria-labelledby="fig-estacion-contenedores-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/estacion-contenedores-en.svg" alt="Container diagram of an offline education station with an AI model behind Nginx." width="1227" height="591" loading="lazy" decoding="async" />
<figcaption id="fig-estacion-contenedores-en"><strong>Container diagram (C4): offline education station.</strong> The model is another proxy route: the rest of the station stays the same. The AI layer (dashed border) is the 2026 proposal; the rest is the base architecture built from open-source parts.</figcaption>
<details><summary>Description</summary><p>Classroom laptops and tablets connect over Wi-Fi to the station's access point, which assigns addresses (DHCP) and resolves names (DNS) without internet. Nginx, as a reverse proxy, sends each route over HTTP to a containerized service: the web hub, Kiwix with offline Wikipedia, Kolibri, Moodle with H5P and, on the /ia/ route, Ollama running Gemma 4 E2B, drawn with a dashed border as the new 2026 layer.</p></details>
</figure>

## 2. Start from the learning objective

Before choosing an AI model, start with what teachers actually need to cover. Every container on the station should fix a real classroom gap rather than showcase a stack.

In 2022, I worked alongside three lead educators, each with over a decade of teaching experience and a three-teacher team. They described problems in curriculum terms, and my job was matching those goals to open tools that run offline:

| Need (in the teacher's words) | Offline resource | How it works offline |
|---|---|---|
| Learn fractions | PhET simulations ("Fractions: Intro") and GeoGebra | The [PhET Android app](https://phet.colorado.edu/en/help-center/running-sims/android) (USD 0.99 per device) runs all HTML5 simulations locally; [installed GeoGebra apps](https://www.geogebra.org/download) also work offline |
| Chemistry and physics labs without physical equipment | PhET simulations | Interactive lab simulations execute directly on the student's device |
| Access to encyclopedias and reference libraries | Offline Wikipedia via [Kiwix](https://kiwix.org/) | Packages Wikipedia and open educational archives into local ZIM files served in the browser |
| Structured courses and interactive exercises | [Kolibri](https://learningequality.org/kolibri/) and Moodle with [H5P](https://h5p.org/) | Kolibri delivers offline courses and quizzes; Moodle hosts interactive HTML5 modules via the H5P plugin |

Once those repositories are in place, the practical engineering question is clear: where does a small language model help, and which one fits in RAM without starving other services?

## 3. Pick the model by the memory you have

To choose a candidate, I reviewed the public model cards for three open-weight models under four billion parameters. On an 8 GB mini PC with no GPU, memory footprint matters far more than general benchmark scores.

| Model | License | Size | Languages | Tools | Reasoning |
|---|---|---|---|---|---|
| [Gemma 4 E2B](https://ai.google.dev/gemma/docs/core/model_card_4) | Apache 2.0 | 2.3B effective (5.1B with embeddings) | 35+ out of the box | Native | Configurable |
| [Qwen3.5 2B](https://huggingface.co/Qwen/Qwen3.5-2B) | Apache 2.0 | 2B | 201 languages and dialects | Yes | Off by default |
| [Phi-4-mini-instruct](https://huggingface.co/microsoft/Phi-4-mini-instruct) | MIT | 3.8B | Unverified in Spanish | Yes | — |

I picked **Gemma 4 E2B** for the initial benchmark for two clear reasons: its card specifies native tool use across 35+ languages, and you can toggle reasoning per request. On CPU, the model process used 4.7 GiB and the container peaked at 7.33 of its 8 GiB cap, leaving little headroom alongside Kiwix, Kolibri, and Moodle.

That footprint happens because 2.3B effective parameters expand to 5.1B once embedding tables sit in RAM. If your host has tighter memory, **Qwen3.5 2B** looks lighter on paper, while Phi-4-mini is heavier and trained only through June 2024. Numbers for those two come from their model cards, as live tests focused on Gemma 4 E2B.

## 4. Run the model as another container behind the proxy

Adding local AI requires no architectural rewrite. Ollama sits behind Nginx on `/ia/` alongside the web hub and offline Wikipedia; to mimic a modest mini PC in `compose.yaml`, I capped its container at 4 cores and 8 GB:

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

In `nginx.conf`, disable buffering (`proxy_buffering off`) so tokens stream to the browser as they arrive. I also set a 300-second read timeout so Nginx does not drop slow CPU requests:

```nginx
server {
  listen 80;
  # The hub lives at /; the model is another Nginx route.
  location /ia/ {
    proxy_pass http://ollama:11434/;
    proxy_buffering off;          # stream tokens to the student
    proxy_read_timeout 300s;      # CPU inference can be slow
  }
}
```

While still online, bring up both containers, pull the Gemma 4 E2B weights once, and verify the proxy route before unplugging the network cable:

```bash
docker compose up -d
docker compose exec ollama ollama pull gemma4:e2b
curl -s http://localhost:8088/ia/api/version
```

If Nginx and Ollama are wired right, the endpoint returns the engine version:

```text
{"version":"0.40.19"}
```

## 5. Give it narrow tools: the model as a router

Rather than letting a small model improvise free-form answers, it works far better as a **constrained router pointing to curated content**. Its job is to understand a Spanish prompt and emit a structured call to an approved local tool.

To test that pattern, I defined two mocked tools—`buscar_wikipedia` and `buscar_recurso` for the hub catalog—and sent five Spanish classroom prompts with zero tuning. It picked the right tool with valid arguments on all five attempts; asked `"Necesito una simulación para enseñar fracciones en quinto"`, it called `buscar_recurso` with `{'materia': 'Matemáticas', 'tema': 'fracciones'}`.

<figure role="group" aria-labelledby="fig-secuencia-herramientas-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/secuencia-herramientas-en.svg" alt="Sequence of a request in which the model picks the buscar_recurso tool." width="1718" height="588" loading="lazy" decoding="async" />
<figcaption id="fig-secuencia-herramientas-en"><strong>Sequence diagram: the model as a router.</strong> The model only decides which tool to call and with what arguments; the resources come from the curated catalog. In the test, the catalog was mocked.</figcaption>
<details><summary>Description</summary><p>A teacher sends an HTTP request to Nginx asking for a fifth-grade fractions simulation (tested in Spanish). Nginx forwards the prompt to Ollama with two declared tools and reasoning disabled, so the model calls buscar_recurso for Math and fractions, and the app queries the hub index to return curated links.</p></details>
</figure>

Hitting five out of five required fixing one configuration trap first. With a 200-token output cap (`num_predict: 200`), my initial run left Gemma 4's thinking mode on by default: all five answers came back empty and only one tool call succeeded because thinking burned the entire budget. Per [Ollama's thinking docs](https://docs.ollama.com/capabilities/thinking), `"think": false` disables that phase and frees every token for the output:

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

Moving to production is straightforward for Wikipedia: [OpenZIM MCP](https://pypi.org/project/openzim-mcp/) already connects models to Kiwix ZIM archives via the Model Context Protocol (MCP). For a custom hub catalog, I found no drop-in equivalent, so your web app would need to expose its own handler.

Opening `/ia/` on the local network also supports an offline **maker lab** where older students or self-taught builders learn AI engineering without cloud bills. Working against that endpoint mirrors the same three habits I use when shipping commercial bots to production:

- **Writing a tool contract:** defining `buscar_recurso` cleanly so the model emits valid arguments reliably.
- **Evaluating behavior:** building a test suite of expected answers and scoring accuracy before editing prompts or weights.
- **Hunting failure modes:** spotting where the model fails on curriculum questions and adding code or review guardrails.

## 6. Check that it works and measure the queue

With reasoning off and a 200-token cap, I ran five Spanish school questions to measure throughput, RAM use, and CPU concurrency. The model streamed at 6.0 to 7.5 tokens per second—13.8 to 31.0 seconds per prompt—holding ~4.7 GiB of resident memory.

The bottleneck appears when several students ask at once, because Ollama queues requests sequentially by default. Two concurrent students pushed the second wait to 34.7 seconds, while four simultaneous queries left the last student waiting **89.2 seconds**, nearly a minute and a half:

<figure role="group" aria-labelledby="fig-fila-4-estudiantes-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-en.svg" alt="Bars with the response time of 4 simultaneous requests: 23.0, 36.2, 62.3 and 89.2 seconds." width="896" height="339" loading="lazy" decoding="async" />
<figcaption id="fig-fila-4-estudiantes-en"><strong>Bar chart: wait with four students at once.</strong> The fourth student waits 89 seconds because Ollama queues CPU requests sequentially. Source: own measurement, 2026-12-13, Ollama 0.40.19 without GPU. <a href="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-en.csv">Data (CSV)</a>.</figcaption>
<details><summary>Description</summary><p>Horizontal bar chart tracking cumulative latency when four prompts hit Gemma 4 E2B at the same time on CPU, climbing from just over twenty seconds for the first reply to nearly ninety seconds for the fourth under Ollama's default single-queue execution.</p></details>
</figure>

These four symptoms cover the main issues you are likely to hit in a school lab:

**Common problems**

| Symptom | Likely cause | Fix |
|---|---|---|
| Empty response body | Thinking tokens exhausted `num_predict` | Pass `"think": false` or raise the token cap |
| Model skips the tool call | Same token starvation during reasoning | Disable thinking with `"think": false` |
| Wait times exceed one minute | Default CPU execution serializes requests | Rotate access by small groups or add a GPU |
| Container hits the memory limit | Model weights and school apps compete for 8 GB | Switch to a 2B-total model or add RAM |

## 7. The teacher reviews: the model got fractions wrong

Speed is not the only risk: a 2.3B effective model makes confident math mistakes that should never reach students unfiltered. Four of the five Spanish prompts produced clear answers, while the fifth got basic arithmetic wrong.

Asked `"¿Por qué 3/4 es mayor que 2/3?"` ("Why is 3/4 greater than 2/3?"), Gemma 4 E2B claimed the premise "is incorrect"—even though 3/4 is 9/12 and 2/3 is 8/12. Stumbling on fractions, the exact topic those educators prioritized in 2022, shows why an unsupervised classroom chat is unsafe: students would walk away with the wrong math.

<figure role="group" aria-labelledby="fig-error-fracciones">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/error-fracciones.png" alt="Terminal output in which Gemma 4 E2B claims 3/4 is not greater than 2/3." width="860" height="269" loading="lazy" decoding="async" />
<figcaption id="fig-error-fracciones"><strong>Screenshot: the model's answer to a fractions question.</strong> The model denies that 3/4 is greater than 2/3, which it is (9/12 vs 8/12). Literal output in Spanish, trimmed. Source: own test; re-run on 2026-12-14 at temperature 0 to show accents, and the answer matched the 2026-12-13 run.</figcaption>
<details><summary>Description</summary><p>Terminal screenshot showing the Spanish prompt "Why is 3/4 greater than 2/3? Explain it with a food example." and the first two response paragraphs, where the model dismisses it as a trick question and highlights the false statement denying the inequality.</p></details>
</figure>

That is why the flow belongs **with the teacher as reviewer**: use the model to turn a learning goal into vetted simulations or draft H5P exercises, then inspect every output before class. You gain full offline autonomy and keep student data inside the building, in exchange for lower accuracy than large cloud models and visible CPU queues.

Skip this setup in three scenarios:

- **When the school already has reliable internet:** a cloud service is far more accurate and cheaper to maintain.
- **Without human review:** keep the model away from students as a direct tutor.
- **If you prefer inference on student devices:** browser engines like [WebLLM](https://webllm.mlc.ai/docs) need WebGPU and fail on older tablets, whereas a central station treats every device equally.

## In summary

- **Size concurrency before buying hardware:** four concurrent CPU queries left the last student waiting 89 seconds in Ollama's queue.
- **Disable thinking for tool calls:** under short token budgets, Gemma 4 burns tokens reasoning before emitting JSON; benchmark against your own curriculum first.
- **Keep teachers in the loop:** failing on basic fractions proves the real cost is educator review time, not container orchestration.
- **Follow the standard reverse-proxy pattern:** run the inference container behind Nginx with `proxy_buffering off`.

---

**Method and limits.** Benchmarked on 2026-12-13 on a desktop (AMD Ryzen 5 3600X, Docker Desktop on Windows) capped at 4 cores and 8 GB with no GPU and mocked tools. This small run of five questions and five tool calls did not test Ollama parallelism, battery draw, or bare-metal mini PC performance.

**Data.** National figures come from Table 2 of [DANE's EDUC-2022 bulletin](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf): 35.3% of rural schools with ICT had internet, a conservative baseline excluding sites with no ICT assets. Department numbers come from Chart 8 of [Report 98 by LEE](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) (July 2024), whose text (69.4%) and chart (76.8%) conflict.

**Code.** [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38) holds `compose.yaml`, `nginx.conf`, the benchmark script, and raw test logs. If you rerun it with the [replication skill](https://github.com/IngPorto/estacion-educativa-ia-offline/blob/main/.claude/skills/replicar-prueba/SKILL.md) and share your report in an issue, it will sit next to mine so other teachers can compare hardware.

**Conflicts of interest.** I worked at Talentum from 2021 to 2022 on Tumlab's first version, have no current ties to Talentum or Lenovo, and draw only on public information. The sales bot mentioned in the maker lab belongs to [Somos Kuenta](https://somoskuenta.com), a company I co-founded, and is unrelated to this station.

*Opinions are my own and do not represent my employer.* Draft assisted by Claude Opus 5.5 and Gemini 4 Hydrogen, December 2026; content, data, and conclusions reviewed by the author.
