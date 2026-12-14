---
title: "Adding AI to an offline school station: a small model behind Nginx"
date: "2026-12-13"
category: "PRACTICAL GUIDE"
summary: "A small language model can run without internet as one more service on a school station, but without a GPU it serves only a few students at a time. I tested Gemma 4 E2B on CPU: it got 4 of 5 school questions right, and with four students asking at once, the last one waited almost a minute and a half."
tags:
  - Local AI
  - Rural education
  - Ollama
  - Gemma
  - Docker
---

**In 2022, 64.7% of rural school sites in Colombia that had some ICT equipment or service had no internet.** That figure comes from the [2022 Formal Education bulletin by DANE](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf), Colombia's national statistics agency. For urban sites, it was 7.6%. A chart in [Report 98 by the Javeriana University's Laboratory of Economics of Education (LEE)](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) puts the share of rural sites without internet at 89.8% in Chocó and 84.8% in Nariño, two departments on the Pacific coast.

**A school without internet can use AI without relying on the cloud.** An offline station (a Wi-Fi access point, a reverse proxy, and containerized services) can serve a small language model as one more service. The cost is waiting: without a GPU, it serves only a few students at a time, and you pick the model based on the hardware you have.

**In 2022, at Talentum, I built the technical base of the first version of Tumlab**: containers, Nginx, and a *hotspot* so students could connect without internet. In December 2026, I set up and measured the AI layer on my own machine, with Gemma 4 E2B. The AI layer I propose is new and built from open-source parts. About Tumlab, I only share what is already public: my CV and a press article by TintaTIC.

**Before you start**
- Assumes: Docker and basic local networking (Wi-Fi, DHCP, DNS).
- Tested with: Ollama 0.40.19, Nginx 1.27, and the `gemma4:e2b` model, CPU only, capped at 4 cores and 8 GB. Verified on 2026-12-13.
- Code: [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38).

**In this article:**
1. [The station is a local network that works without internet](#1-the-station-is-a-local-network-that-works-without-internet): the base architecture.
2. [Start from the learning objective](#2-start-from-the-learning-objective): every service answers a teacher's need.
3. [Pick the model by the memory you have](#3-pick-the-model-by-the-memory-you-have): three candidates and why Gemma 4 E2B.
4. [Run the model as one more container behind the proxy](#4-run-the-model-as-one-more-container-behind-the-proxy): the compose file and Nginx.
5. [Give it narrow tools: the model as a router](#5-give-it-narrow-tools-the-model-as-a-router): 5 of 5 correct calls.
6. [Check that it works and measure the queue](#6-check-that-it-works-and-measure-the-queue): speed, memory, and waiting time.
7. [The teacher reviews: the model got fractions wrong](#7-the-teacher-reviews-the-model-got-fractions-wrong): trade-offs and when not to do this.

## 1. The station is a local network that works without internet

**The classroom connects to the station's own Wi-Fi access point, and a proxy routes traffic to containerized services.** You only need internet to download content and updates.

**This is how I set it up in 2022.** The server acted as the router: it created its own Wi-Fi network, gave each device an address (DHCP), and resolved service names (DNS). Students opened a web hub from laptops and tablets. Nginx, as a reverse proxy, sent each route to a service in a Docker container on Linux.

**The hardware can be modest.** According to a [November 2022 article by TintaTIC](https://tintatic.com/tumlab-iniciativa-para-que-ninos-del-campo-mejoren-su-educacion/), Tumlab is made of "microservers connected to power banks" (translated from Spanish). That suggests a small battery-powered machine can serve content offline; I did not measure power draw.

<figure role="group" aria-labelledby="fig-estacion-contenedores-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/estacion-contenedores-en.svg" alt="Container diagram of an offline education station with an AI model behind Nginx." width="1227" height="591" loading="lazy" decoding="async" />
<figcaption id="fig-estacion-contenedores-en"><strong>Container diagram (C4): offline education station.</strong> The model is one more proxy route: the rest of the station stays the same. The AI layer (dashed border) is the 2026 proposal; the rest is the base architecture built from open-source parts.</figcaption>
<details><summary>Description</summary><p>Classroom laptops and tablets connect over Wi-Fi to the station's access point, which assigns addresses (DHCP) and resolves names (DNS) without internet. Nginx, as a reverse proxy, sends each route over HTTP to a containerized service: the web hub, Kiwix with offline Wikipedia, Kolibri, Moodle with H5P and, on the /ia/ route, Ollama running Gemma 4 E2B, drawn with a dashed border as the new 2026 layer.</p></details>
</figure>

## 2. Start from the learning objective

**Every service on the station should answer a need the teacher names in their own words.**

**In 2022, I worked with 3 lead educators**, each with more than 10 years of experience and a team of 3 educators. They talked about the curriculum map, learning objectives, and learning challenges. My job was to turn that into resources that worked without internet.

| Need (in the teacher's words) | Offline resource | How it works without internet |
|---|---|---|
| Learn fractions | PhET simulations ("Fractions: Intro") and GeoGebra | The [PhET app](https://phet.colorado.edu/en/help-center/running-sims/android) (Android, USD 0.99 per device) "allows native offline use of all the HTML5 sims"; the [installed GeoGebra apps](https://www.geogebra.org/download) also work offline |
| Chemistry and physics labs where there are none | PhET simulations | Same as above |
| Access to repositories and libraries | Offline Wikipedia with [Kiwix](https://kiwix.org/) | Kiwix brings free knowledge "where the Internet is not" |
| Courses and interactive activities | [Kolibri](https://learningequality.org/kolibri/), Moodle with [H5P](https://h5p.org/) | Kolibri is designed for learning "without the Internet"; H5P has a Moodle *plugin* |

## 3. Pick the model by the memory you have

**I reviewed three small, openly licensed models and chose Gemma 4 E2B.** On CPU, the model process used about 4.7 GiB, and the whole container used 7.33 of its 8 GiB limit. I did not measure it alongside Kiwix, Kolibri, or Moodle; with 8 GB, my estimate is that the margin is tight.

| Model | License | Size | Languages | Tools | Reasoning |
|---|---|---|---|---|---|
| [Gemma 4 E2B](https://ai.google.dev/gemma/docs/core/model_card_4) | Apache 2.0 | 2.3B effective (5.1B with *embeddings*) | 35+ out of the box | Native | Configurable |
| [Qwen3.5 2B](https://huggingface.co/Qwen/Qwen3.5-2B) | Apache 2.0 | 2B | 201 languages and dialects | Yes | Off by default |
| [Phi-4-mini-instruct](https://huggingface.co/microsoft/Phi-4-mini-instruct) | MIT | 3.8B | Not checked | Yes | — |

**I chose Gemma 4 E2B for two reasons.** Both the Gemma and Qwen model cards declare tool use; I picked Gemma to measure first, and in my test it answered and picked tools in Spanish with no tuning. Qwen3.5 2B is smaller in total (2B vs. 5.1B with *embeddings*), but I did not measure it. Phi-4-mini is larger, and its public training data only goes up to June 2024.

**I did not compare all three on my machine.** I only measured Gemma 4 E2B; the numbers for the other two come from their model cards. If your machine has less memory, it is worth repeating the test with Qwen3.5 2B.

## 4. Run the model as one more container behind the proxy

**The model is one more Nginx route (`/ia/`), just like the hub or offline Wikipedia.** For the test, I capped the container at 4 cores and 8 GB, with no GPU, to mimic a mini PC.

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

**The proxy does not buffer the response**, so the student sees the text while it is being generated.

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

**Download the model once, with internet**, and from then on the station works offline:

```bash
docker compose up -d
docker compose exec ollama ollama pull gemma4:e2b
curl -s http://localhost:8088/ia/api/version
```

Expected output:

```text
{"version":"0.40.19"}
```

## 5. Give it narrow tools: the model as a router

**The model should not orchestrate the apps on its own.** Its job is to understand the question in Spanish and call narrow tools that return resources someone already curated. That is my design choice.

**I tested two tools:** `buscar_wikipedia` (search Wikipedia) and `buscar_recurso` (search the hub catalog for simulations and activities). With 5 requests in Spanish, the model picked the right tool 5 of 5 times. Given "Necesito una simulación para enseñar fracciones en quinto" ("I need a simulation to teach fractions in 5th grade"), it called `buscar_recurso` with `{'materia': 'Matemáticas', 'tema': 'fracciones'}` (subject: math, topic: fractions).

<figure role="group" aria-labelledby="fig-secuencia-herramientas-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/secuencia-herramientas-en.svg" alt="Sequence of a request in which the model picks the buscar_recurso tool." width="1718" height="588" loading="lazy" decoding="async" />
<figcaption id="fig-secuencia-herramientas-en"><strong>Sequence diagram: the model as a router.</strong> The model only decides which tool to call and with what arguments; the resources come from the curated catalog. In the test, the catalog was mocked.</figcaption>
<details><summary>Description</summary><p>A teacher sends Nginx an HTTP request asking for a simulation to teach fractions in 5th grade (the test prompt was in Spanish). Nginx forwards it to Ollama with two declared tools and reasoning turned off. The model answers with a call to buscar_recurso with subject Matemáticas and topic fracciones. The app runs that search on the hub catalog, which returns curated resources; in the test, the catalog was mocked.</p></details>
</figure>

**My first run, with reasoning on, returned empty answers to all 5 school questions.** The model generated 200 tokens, but none reached the text, and it only got 1 of 5 tool calls right. Gemma 4 reasons before answering, and with that limit it spent its whole budget thinking. According to the [Ollama documentation](https://docs.ollama.com/capabilities/thinking), the `think: false` field turns it off.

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

**For offline Wikipedia, a real tool already exists; for the hub catalog, I did not find one.** [OpenZIM MCP](https://pypi.org/project/openzim-mcp/) connects a model to Kiwix's offline Wikipedia files (ZIM format) through MCP, a protocol for giving a model tools. In my test, the tools were mocked: I did not connect the model to Kiwix or to the catalog.

**I propose a maker lab on top of the same local API.** I have not tried it in a classroom yet. The idea is that, besides answering questions, the station teaches anyone learning on their own how to build with AI.

**These are the same tasks I do when I put a sales bot into production:** define its tools, test it with questions that have expected answers, and block the topics it must not touch. I believe a self-taught person who practices this has a trade, whether for their own business or for a job. The lab would have three challenges, all offline:
- **Write a tool:** define `buscar_recurso` and get the model to call it correctly.
- **Evaluate the model:** build a bank of questions with expected answers and count the hits, as I did in sections 5 and 7.
- **Hunt for errors:** find failures like the fractions one in section 7 and design ways to prevent them.

## 6. Check that it works and measure the queue

**On CPU, the model generates 6–7.5 tokens per second, but it serves requests in a queue.** With 4 students asking at once, the last one waited 89 seconds.

**I measured three things on 2026-12-13**, with 5 school questions in Spanish and a 200-token limit per answer:
- **Speed:** each answer took between 13.8 and 31.0 seconds.
- **Memory:** the model process used about 4.7 GiB.
- **Concurrency:** with the default settings, requests are served one after another; I did not test Ollama's parallelism options. With 2 students, the last one waited 34.7 s; with 4, 89.2 s.

<figure role="group" aria-labelledby="fig-fila-4-estudiantes-en">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-en.svg" alt="Bars with the response time of 4 simultaneous requests: 23.0, 36.2, 62.3 and 89.2 seconds." width="896" height="339" loading="lazy" decoding="async" />
<figcaption id="fig-fila-4-estudiantes-en"><strong>Bar chart: wait with 4 students at once.</strong> With 4 students at once, the last one waits 89 s: the model serves them in a queue. Source: own measurement, 2026-12-13, Ollama 0.40.19 without GPU. <a href="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/fila-4-estudiantes-en.csv">Data (CSV)</a>.</figcaption>
<details><summary>Description</summary><p>Four requests sent at once to Gemma 4 E2B on CPU. The first to finish took 23.0 seconds; the second, 36.2; the third, 62.3; and the last, 89.2. With Ollama's default settings, requests are served in a queue.</p></details>
</figure>

**Common problems**

| Symptom | Likely cause | Fix |
|---|---|---|
| The answer comes back empty | Reasoning used up the token limit | Send `"think": false` or raise the limit |
| The model does not call the tool | Same cause: no tokens left for the call | `"think": false` |
| Students wait more than a minute | Requests queue up on CPU | Take turns by group, or use a machine with a GPU |
| Memory hits the limit | The model and services compete for 8 GB | A smaller model or more RAM |

## 7. The teacher reviews: the model got fractions wrong

**A small model can make mistakes, and in the classroom the teacher has to catch them.** In my test, 4 of 5 answers were correct and clear; the fifth had a content error.

**I asked "¿Por qué 3/4 es mayor que 2/3?" ("Why is 3/4 greater than 2/3?")** and it answered that the claim "is incorrect." But 3/4 is greater than 2/3. It is exactly the topic the educators asked for in 2022. A student alone with that chat would learn something false.

<figure role="group" aria-labelledby="fig-error-fracciones">
<img src="/images/como-construir-una-estacion-educativa-de-contenidos-multimedia-impulsada-por-ia/error-fracciones.png" alt="Terminal output in which Gemma 4 E2B claims 3/4 is not greater than 2/3." width="860" height="269" loading="lazy" decoding="async" />
<figcaption id="fig-error-fracciones"><strong>Screenshot: the model's answer to a fractions question.</strong> The model denies that 3/4 is greater than 2/3, which it is (9/12 vs 8/12). Literal output in Spanish, trimmed. Source: own test; re-run on 2026-12-14 at temperature 0 to show accents, and the answer matched the 2026-12-13 run.</figcaption>
<details><summary>Description</summary><p>Prompt sent to the model, in Spanish: «Why is 3/4 greater than 2/3? Explain it with a food example.». The model replies that it is a trick question and that the claim that 3/4 is greater than 2/3 is incorrect, which is false: 3/4 equals 9/12 and 2/3 equals 8/12. The wrong sentence is highlighted. The answer is cut after the second paragraph.</p></details>
</figure>

**That is why I believe the flow should go through the teacher:** from the learning objective to a list of resources or a draft H5P activity, which the teacher reviews before taking it to class.

**The trade-off is this:** the station does not depend on a connection or a vendor, and student data never leaves the school site. In exchange, a small model usually answers worse than a large one (I did not compare them) and, without a GPU, serves only a few students at a time.

**When not to do this:**
- **If the school site already has stable internet**, a cloud service may be simpler to maintain.
- **If no one will review what the model generates**, do not put it in front of students.
- **If you want each student to have their own model**, in-browser AI with [WebLLM](https://webllm.mlc.ai/docs) uses WebGPU. With laptops and tablets of mixed specs, I believe it would work on some devices and not on others.

## In summary

- **Before buying hardware**, decide how many students will use the AI at once: with 4, on CPU, the last one waited 89 s.
- **Before opening it to a classroom**, turn reasoning off if you use tools, and test the model with questions from your curriculum.
- **Before it reaches a student**, a teacher reviews what it generates; the model failed precisely on fractions. I believe the biggest cost will be the reviewing teacher's time.
- **If you are a teacher:** use the model to go from the learning objective to the resource, and review everything it generates.
- **If you are a junior engineer:** it is the same pattern as any web service: a container behind a proxy.

---

**Method and limits.** Test run on 2026-12-13 on a single machine (AMD Ryzen 5 3600X with Docker Desktop on Windows), capped at 4 cores and 8 GB, no GPU. One run, 5 questions, and 5 tool cases: a small sample. The tools were mocked. I did not measure power or battery. Docker Desktop is not a real mini PC: repeat the test on your own hardware.

**Data.** The national figure comes from [DANE's EDUC-2022 bulletin](https://www.dane.gov.co/files/operaciones/EDUC/bol-EDUC-2022.pdf) (Table 2): 35.3% of rural sites with ICT had internet. It is a conservative figure, because it excludes sites with no ICT equipment or service at all. The department figures come from Chart 8 of [Report 98 by the LEE at Universidad Javeriana](https://www.javeriana.edu.co/recursosdb/5581483/11594517/INFORME98-Educacio%CC%81n-rural+LEE2024.pdf) (July 2024). That report contradicts itself: its text gives 69.4% nationally, and its chart, 76.8%.

**Code.** [IngPorto/estacion-educativa-ia-offline@49f5c38](https://github.com/IngPorto/estacion-educativa-ia-offline/tree/49f5c38): compose file, Nginx config, benchmark script, and the original test outputs.

**Conflicts of interest.** I worked at Talentum from 2021 to 2022 and took part in the first version of Tumlab. Today I have no relationship with Talentum or with Lenovo, Talentum's partner on Tumlab. About Tumlab, I only share what is public. The sales bot I mention in section 5 belongs to Somos Kuenta, a company I co-founded; it has no relationship with this station.

*Opinions are my own and do not represent my employer.* Draft assisted by Claude Opus 5.5, December 2026; content, data, and conclusions reviewed by the author.
