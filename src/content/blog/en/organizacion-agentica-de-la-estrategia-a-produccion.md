---
title: "Before intent.md: an agent organization starts with its CEO's strategy"
date: "2026-12-29"
category: "OPINION"
summary: "Anthropic's playbook for building software with agents starts only after an intent exists. I propose a model that starts earlier, with the goal the CEO sets, and carries it down to code in production. From there it comes back with signals, and where the risk demands it, a person decides."
tags:
  - AI agents
  - AI-native SDLC
  - Strategy
  - AI governance
  - Technical leadership
---

In August 2026, Anthropic published a playbook for rebuilding the software development lifecycle (SDLC) around agents: [The AI-native SDLC playbook](https://claude.com/blog/the-ai-native-sdlc-playbook). You can read it as a recipe for setting up an agent-driven software factory inside a company. But it starts once the intent already exists, and its first step captures that intent in a file (`intent.md`).

The playbook has the product owner decide whether that intent moves on to build, but it doesn't say what criteria drive that choice or which goals the intent moves. I propose turning that factory into an agent organization that starts earlier, in the strategy of whoever leads it, a role I call its CEO. From there, **a single thread ties the goal to the code in production and comes back with the signals that show whether the goal moved**. Where the risk demands it, a person decides.

In December, I wrote version 0.4 of a methodology based on that playbook. With it, nine agents ran the cycle up to my methodology's design stage, passing through gates, the checkpoints between one step and the next. None of them moved forward unless I asked for the next step, and decisions reached me as text in a chat. I had agents but not an organization, and almost everything that follows is an untested proposal.

**In this article:**

1. [Starting at intent.md makes sense if someone already decided what to build](#1-starting-at-intentmd-makes-sense-if-someone-already-decided-what-to-build): what the playbook solves and what it leaves out.
2. [The CEO's strategy is the first artifact](#2-the-ceos-strategy-is-the-first-artifact): who holds that role and why it can say "don't build."
3. [One thread runs from the goal to the code and back with signals](#3-one-thread-runs-from-the-goal-to-the-code-and-back-with-signals): the four phases, who decides at each gate, and the two ways back.
4. [Agents work in areas and answer from a shared memory](#4-agents-work-in-areas-and-answer-from-a-shared-memory): what changes compared with a single coordinator.
5. [People decide where the risk demands it](#5-people-decide-where-the-risk-demands-it): the veto, the short list, and four autonomy levels.
6. [Ask for fewer decisions, at the plan level, on a card](#6-ask-for-fewer-decisions-at-the-plan-level-on-a-card): why approving every step protects so little.
7. [The strongest objections](#7-the-strongest-objections): five reasonable criticisms and what I concede to each.
8. [What changes in practice and when to skip it](#8-what-changes-in-practice-and-when-to-skip-it): where to start, what it costs, and when the playbook is enough.

## 1. Starting at intent.md makes sense if someone already decided what to build

The playbook, written for engineering teams, does a good job of what it sets out to do: redesigning the cycle used to build software. It splits that cycle into six nonlinear stages, from Plan to Maintain, and leaves every major approval to a person.

The product owner decides whether the intent and the spec move on to build, and the engineer approves the plan. Agents review code in layers, the deepest human review is reserved for regulated and critical work, and a code owner approves the code before it is merged.

The playbook also closes a loop: when a production metric drifts outside its control limits, that deviation writes the next `intent.md`.

A companion guide for technical and business leaders, [The path to an AI-native SDLC](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start), starts by agreeing on one speed metric and one quality metric.

A reasonable reading, and one I partly share, is that this is enough. If the company already has someone who decides what to build, starting at the intent separates responsibilities cleanly: the business decides what gets built, and the engineering cycle makes sure it gets built well.

That split leaves a gap once agents run the factory, because the playbook doesn't organize them into roles with a path for escalating questions. On parallel sessions, it says the only thing they share is the engineer steering them. In my methodology, that engineer was me.

Nor does the playbook say how intents get prioritized or who sets the goals they should serve, and the guide's metrics stop at software delivery. Someone has to set those goals and answer for them.

<figure role="group" aria-labelledby="fig-hilo-desde-la-meta-en">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/hilo-desde-la-meta-en.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/hilo-desde-la-meta-en.svg" alt="Horizontal diagram of the path from the goal to production, split between what the playbook covers and what the model adds." width="882" height="378" loading="lazy" decoding="async" /></a>
<figcaption id="fig-hilo-desde-la-meta-en"><strong>Scope diagram: how much of the path the playbook covers.</strong> The playbook starts at the intent, and its loop returns there; the model adds the goal and the initiative before it and carries the production signal back up to the goal. Tap the diagram to enlarge it.</figcaption>
<details><summary>Description</summary><p>Two zones sit side by side. On the left, "Added by the model," a heavy-bordered box holds the goal set by the CEO and leads to the chosen initiative, which can also be "don't build." An arrow labeled "becomes the intent" crosses into the right zone, "Covered by the playbook," where intent.md, marked as the playbook's starting point, is followed by Code and Production. The playbook's loop leaves Production as a dashed gray line that runs under Code and rises to intent.md, labeled "metric outside limits → new intent.md." Below Production, outside both zones, a dashed box labeled Signal asks whether the goal moved. A single orange line leaves it, runs beneath both zones with the label "back to the goal," and ends at the goal. A legend at the bottom names the two kinds of line.</p></details>
</figure>

## 2. The CEO's strategy is the first artifact

In my model, a Strategy phase comes before any `intent.md`, and its first artifact is the goal the CEO sets. CEO is my name for the role of whoever leads the agent organization: they run it, give it instructions, make decisions, and answer to the company. The role can go to company leadership or to someone the company appoints.

Two human roles advise the CEO, one for strategy and business and one for technology and operations, and they decide when the CEO delegates to them. Above everyone, the CEO included, sit the minimum standards for quality and security, and anything that fails one of them doesn't move forward.

The phase asks six questions in order: diagnosis, direction, goal, the decision that would move it, opportunities, and priority. Each one rests on a published method, such as Richard Rumelt's kernel of strategy. The methods already exist; what's new is the order in which I combine them.

Agents prepare the diagnosis, and that's where a little skepticism pays off. In [DeepTRACE](https://arxiv.org/abs/2509.04499) (2025), an audit of AI search engines and deep research agents, only 40% to 80% of citations supported the sentence they were attached to, depending on the system, and answers to debate questions tended to argue only one side.

So in the model, nothing goes into the diagnosis without a source, and a person opens a few of those sources at random to check that they back up what the agent wrote.

According to [a RAND report](https://www.rand.org/pubs/research_reports/RRA2680-1.html) (2024), the leading cause of failure in AI projects was misunderstanding or miscommunicating the problem. Given that risk, the Strategy phase has to be able to conclude that there is nothing to code. Its answer can be **"don't build"**: buy something off the shelf, change a process, clean up the data first, or do nothing.

The CEO works through strategy with the company in five steps: prepare, discuss, cross-check, decide, and translate. In the last step, what was decided becomes inputs the agents can use.

The goal and the chosen initiative become the intent, and the minimum standards go into the harness (the guides and checks that surround the model). The rules go into the ontology, a shared map of concepts and rules inspired by [Palantir's](https://www.palantir.com/docs/foundry/ontology/core-concepts/).

## 3. One thread runs from the goal to the code and back with signals

Once the goal is written down, the hard part is keeping it from getting lost on the way to the code. The model has four phases, each with its own question. There are eight gates in all: a new one, the strategy gate, which closes the first phase with a draft `intent.md`, and the seven my methodology already had.

| Phase | Question | What happens | Gates | Who decides |
|---|---|---|---|---|
| Strategy | What are we trying to win? | Diagnosis, goal, decision, and priority | Which goal moves and how much to invest | The CEO |
| Exploration | Is this what's needed? | Understand, create, prototype, and test with people | Context, specification, and design | Context: a verifier agent. Specification and design: the product owner |
| Construction | Is it built right? | Plan the implementation, build, and verify | Code and tests | Code: for now, a person, after another agent's review. Tests: an automated check |
| Operations | Does it work and move the goal? | Deploy, observe, and evolve | Production release and which signal becomes work | For now, a named person |

Each gate has a single decider, named if it's a person, and no agent signs off on its own work.

The playbook's six stages fit into the last three phases. Plan and Design fall under Exploration, where a person approves the intent and the spec together; Build and Test fall under Construction; and Deploy and Maintain, under Operations.

The phases are joined by a thread you can follow in both directions. Here is how it looks in a made-up example, a food distributor:

- **Goal:** cut returns from eight to five per hundred orders within six months.
- **Decision:** which orders to confirm before dispatch.
- **Obstacle:** no one knows which ones are at risk until they come back.
- **Initiative:** notify the customer and sort the route by risk, which flows into the `intent.md` and the code.
- **Signal:** returns per route, every week.
- **Stopping rule:** if returns haven't dropped below seven per hundred within three months, the initiative goes back to Strategy.

If someone asks why a screen exists, say the one that sorts the route by risk, **you follow the thread up to the goal**. The signal handles the way back: every week, returns per route show whether the goal moved, and the stopping rule, agreed on with the goal before anything is built, says when to stop waiting.

The playbook already runs the short loop, from Maintain to a new intent. My model adds two loops that reach higher: back to Exploration when a new need appears, and back to Strategy when the goal doesn't move or stops mattering. Together they work like a cybernetic system, one that corrects its course using the signal from its own output.

<figure role="group" aria-labelledby="fig-fases-compuertas-retornos-en">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/fases-compuertas-retornos-en.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/fases-compuertas-retornos-en.svg" alt="Vertical diagram of four phases, from Strategy to Operations, with the playbook's stages inside the last three and three return arrows." width="743" height="732" loading="lazy" decoding="async" /></a>
<figcaption id="fig-fases-compuertas-retornos-en"><strong>Phase diagram: the model's gates and loops.</strong> The playbook's cycle is spread across the bottom three phases; what's new, in orange, is the top phase and the two loops that reach higher than the playbook's.</figcaption>
<details><summary>Description</summary><p>Four bands run from top to bottom, each with its question. Strategy, with an orange border and one gate, holds none of the playbook's stages and carries the tag "before intent.md." From it, an arrow labeled "draft intent.md" leads down to Exploration, which holds Plan, Design, and three gates. An arrow labeled "intent and spec approved" leads to Construction, with Build, Test, and two gates, and another, labeled "code and tests approved," leads to Operations, with Deploy, Maintain, and two more gates. On the left, a dashed gray line leaves Maintain and returns to Plan with the label "playbook: metric outside limits → new intent.md." On the right, two solid orange lines leave Operations: the inner one reaches Exploration with the label "new need," and the outer one climbs to Strategy with the label "goal doesn't move or stops mattering."</p></details>
</figure>

## 4. Agents work in areas and answer from a shared memory

Whether the thread goes down and comes back depends on who moves it. My methodology already had a lead agent coordinating the others, and that wasn't enough. With no areas holding authority of their own and no ladder for escalating questions, everything nontrivial landed back on me.

In the model, fifteen agents are grouped into areas such as product, experience, engineering, quality, or operations, each with authority over its part of the work. Nine already have their roles written down. The coordinator is left to distribute work, watch deadlines, and clear blockers.

Adding agents guarantees nothing on its own. In [a study of 260 configurations](https://arxiv.org/html/2512.08296v3) (2026), splitting up tasks helped by up to 81% on analysis that could be divided and hurt by up to 70% on step-by-step planning. That's why, in the model, several agents research and review, but **only one writes each deliverable and another verifies it**.

Work doesn't always arrive as a ticket. Sometimes it shows up as a remark in a conversation, which can generate work without turning into an order. Only lookups and cheap, disposable prototypes move ahead; everything else waits for someone to confirm it.

At the distributor, someone mentions that the drivers' app won't open out on the road. The Operations area works out on its own which routes it fails on, and the Experience area builds a prototype. But expanding the scope so the app works without cell coverage goes back to that person as a decision.

Agents first check the ontology, the shared memory that records what is known and who vouched for it. Whatever is missing there climbs an escalation ladder: the responsible area, an agent that proposes an assumption and flags it as one, the advisory role, and the CEO. The answer goes back into the ontology, so that the same question doesn't have to reach a person twice.

<figure role="group" aria-labelledby="fig-escalera-de-dudas-en">
<a href="/images/organizacion-agentica-de-la-estrategia-a-produccion/escalera-de-dudas-en.svg"><img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/escalera-de-dudas-en.svg" alt="Diagram of the ladder an agent's question climbs, from the ontology to the CEO, with answers returning to the ontology." width="762" height="592" loading="lazy" decoding="async" /></a>
<figcaption id="fig-escalera-de-dudas-en"><strong>Escalation diagram: how a question travels from an agent to the CEO.</strong> A question reaches a person only when the ontology, the area, and a flagged assumption weren't enough, and the answer is stored for next time.</figcaption>
<details><summary>Description</summary><p>At the bottom left, an agent with a question checks the ontology first: a tall cylinder holding the shared memory of what is known and who vouched for it. If the answer is missing, an arrow labeled "if missing" carries the question to the right-hand column, which reads from the bottom up. The agents zone, with a dashed border, holds the responsible area and, above it, the agent that proposes an assumption flagged as such. The people zone continues with the advisory role for strategy or technology and, at the top, the CEO, who decides and is accountable. From each rung, a dashed orange line runs left, back to the ontology; the top one is labeled "the answer returns."</p></details>
</figure>

## 5. People decide where the risk demands it

With the work divided up, what's left is deciding who approves what, and the companion guide provides a starting point. It sorts changes by risk (exploration, routine, and critical), proposes lighter review for the less risky ones, and calls for a pause if reverts go up. My model adds **what a person's silence means and what can never move forward on silence**.

A veto is the right to stop something before it happens. The agent announces what it will do and how to undo it, and goes ahead if no one stops it within one business day after the notice is confirmed as delivered. That means it only works for things that can be undone.

Separate from the veto is the short list, the matters that **never move forward on silence**:

- Money and contracts.
- Personal data.
- Irreversible production releases and permanent deletions.
- Permissions, security, and the autonomy policy itself.
- Changes to goals, scope, or strategy.
- Messages to customers, suppliers, or other third parties.

At the distributor, starting to notify customers counts as a message to third parties, so that release always waits for a yes.

The veto and the short list combine into four autonomy levels. Each level is assigned per domain, the kind of work in which autonomy is earned or lost, such as code or analysis:

| Level | What it does | If no one responds | Where it starts |
|---|---|---|---|
| Proposes | Prepares options and stops | Nothing happens | Domains with recent failures, until trust is restored |
| Asks permission | Waits for a yes | Nothing happens | The short list, which includes strategy |
| Acts unless vetoed | Gives notice, waits one business day, and proceeds | It happens | Improvements within scope; code, once a channel confirms the notice was delivered (for now, it waits for a person); reversible releases, after the first real release |
| Acts and reports | Does it and reports afterward | Already done | Analysis, documents, and prototypes |

Autonomy is earned through verified deliverables and lost automatically. Just as the guide pauses when reverts go up, a domain drops one level when failures or rollbacks go up.

## 6. Ask for fewer decisions, at the plan level, on a card

The levels address something the vendor's own data on [Claude Code's auto mode](https://claude.com/blog/auto-mode-default-in-claude-code) shows: asking permission for everything protects less than you'd think. People blocked about 17% of dangerous commands at first, but only 5% after seeing 50 or more prompts. They also rejected just 3% of individual permission requests, compared with 39% of plans. Given those numbers, I follow one rule: **ask for fewer decisions, and ask for them at the plan level**.

When a decision does need a person, it should reach them as a card. At the distributor, the card about the drivers' app would ask: "Should we expand the scope so the app works without cell coverage?" Below that, it would show the impact, the options with their cost, how to undo it, and what happens if no one responds.

An agent puts the card together, so whoever decides with it can end up approving the agent's framing rather than the decision. To guard against that, the card also shows the discarded options and links to their evidence. If the matter is on the short list, as strategy is, it adds objections from a second agent that didn't prepare it.

The chat where decisions arrive today doesn't confirm that a notice was delivered. My methodology's validator requires an approver at every gate and rejects all 41 known errors that a test plants in it. Even so, it can't tell who typed an "ok, go ahead" on a person's behalf.

Until the channel can confirm delivery, the veto clock doesn't start, and code keeps waiting for a person. Letting code through on silence is the most obvious objection to the model, though not the only one.

<figure role="group" aria-labelledby="fig-chat-frente-a-tarjeta-en">
<img src="/images/organizacion-agentica-de-la-estrategia-a-produccion/chat-frente-a-tarjeta.webp" alt="Two-part illustration: a long chat that ends in an anonymous thumbs-up, and a decision card made of icons." width="1344" height="756" loading="lazy" decoding="async" />
<figcaption id="fig-chat-frente-a-tarjeta-en"><strong>Illustration: from chat to decision card.</strong> A thumbs-up in a chat doesn't say who gave it; the card gathers what you need to decide at a glance. Image generated with Nano Banana (Gemini) via Antigravity.</figcaption>
<details><summary>Description</summary><p>On the left, in grays, a phone screen shows a chat of about a dozen bubbles filled with scribbles and no letters. At the bottom, a small bubble holds a thumbs-up, and next to it, where the sender should be, sits a circle with a question mark. On the right, a sand-colored card shows a van on a country road next to a cell-reception icon crossed out in orange. Below it come a large question mark and then three options with stacks of coins of increasing height, the middle one outlined in orange. Along the bottom are three icons: bars for impact, a circular undo arrow, and an hourglass for what happens if no one responds.</p></details>
</figure>

## 7. The strongest objections

- **"It's bureaucracy: with agents, building something and throwing it away is cheap."** The first version is cheap; what worries me is every change after it. In [a benchmark where agents extend the same codebase in stages](https://arxiv.org/html/2603.24755) (SlopCodeBench, 2026), structure degraded 77% of the time. In [an experiment with 151 participants](https://arxiv.org/abs/2507.00788), on the other hand, extending AI-generated code cost no more. So I narrow the argument: without controls, structure degrades, and I suspect the cost of changing the code ends up rising with it.
- **"Strategy belongs to the business, not to engineering."** Agreed, and the model leaves it with the CEO, who works it out with the company in five steps. The CTO, the person who leads technology, fits the advisory role for technology and operations, and what the model asks of engineering is that every piece of code can be traced back to a goal.
- **"Letting code through on silence is irresponsible."** It's the riskiest bet, and it's where I depart from the playbook, which still requires a person's approval before code is merged. In my model, code would advance under the veto rule only if another agent reviewed it, the tests pass, it can be rolled back, and it doesn't touch the short list. I made that call before having any verified deliverables, which is why it requires more conditions than any other veto. And anyone can pause an area or the entire organization.

  Even so, passing tests mean little if the agent can game them. In [ImpossibleBench](https://arxiv.org/abs/2510.20270) (2025), the tests deliberately contradict the spec, so passing them takes cheating. GPT-5, the OpenAI model, passed them in 54% of the tasks in one variant, and in the Claude models the study tested, more than 79% of the cheating came from editing the tests.

  In the model, those tests come from the spec's acceptance examples, the quality area writes them, and the agent doing the build can only read them. According to the same study, that keeps the agent from editing them but not from special-casing their inputs. It's one more reason passing the tests is only one of the four conditions.
- **"Life cycle standards already exist; we don't need another method."** [ISO/IEC/IEEE 15288](https://www.iso.org/standard/81702.html) (2023), the international standard for system life cycle processes, already defines decision management and risk management, and the model doesn't replace them. What it adds is how the work is split between people and agents: what an agent decides on its own, what silence means, and when a domain loses autonomy.
- **"None of this is proven."** Largely true, since the cycle only reached my methodology's design stage. Strategy, six of the fifteen agents, the decision system, rollout inside a company, and production releases remain untested. For a first real case, I propose measuring the impact on the goal, the hours of human attention it demands, how long each decision waits for a person, and the DORA metrics, which measure software delivery.

## 8. What changes in practice and when to skip it

If you lead technology and have adopted the playbook, there's no need to replace it. What helps is putting a strategy phase in front of it and organizing the agents around it.

Before the first `intent.md`, ask someone with authority to say which goal it moves, to answer for that goal, and to set when the initiative gets dropped. Write the short list before granting autonomy. Then raise each domain's autonomy with the progression the guide proposes for every automation: manual, shadow mode (running in parallel with no real effect), and automated.

The method improves under the same rule as the product: no improvement without an observed signal, such as rework, waiting, or a repeated error. If the signal doesn't go away, the change is rolled back.

In my methodology, rules were reviewed after the fact, and that didn't stop anyone from skipping them, so each improvement goes to the strongest place available. That means an executable check when possible; failing that, a schema, then the agent's definition, and as a last resort, a document. It's the harness idea Birgitta Böckeler describes [on Martin Fowler's site](https://martinfowler.com/articles/harness-engineering.html): an instruction guides, but a check that runs enforces.

The model has costs: each veto adds one business day of waiting, and if no one holds the CEO role, the organization stalls. The ontology also needs pruning. In [a 2026 study](https://arxiv.org/abs/2602.11988), giving agents repository context files made the work more than 20% more expensive without improving their results overall.

The model is overkill when an off-the-shelf product or a simple rule solves the problem, when the decision comes up only a few times a year, or when the work is mostly physical. And if your team gets clear requests from a business that already decides what to build, the playbook is enough.

## In summary

- **Ask for a goal before the first `intent.md`:** what the playbook lacks sits before the intent and between the agents.
- **Trace every screen to a goal:** if the goal doesn't move by the agreed deadline, send the cycle back to strategy.
- **Write the short list, and who decides each gate, before granting autonomy:** every approval should say how to undo it and what happens if no one responds.

---

**Facts and opinion.** I cite public documentation and studies, read between December 28 and 30, 2026; the auto mode data was published by the vendor. The methodology, the nine agents, the validator, and the finding that I had agents but not an organization come from my own experience. The rest is a proposal: no full cycle, from strategy to production, has been run, and the distributor and its figures are made up.

**Changes.** On December 30, 2026, I added who decides at each gate, the source check on the diagnosis, how the card keeps the agent's framing in check, the stopping rule, who writes the tests, and the standards objection, prompted by a public discussion of a similar model.

**Conflict of interest.** I'm validating this model as a service together with other people.

*Opinions are my own and do not represent my employer.* Draft and English version assisted by Claude Opus 5.5, December 2026; illustration generated with Nano Banana (Gemini) via Antigravity, diagrams made with React Flow; content, data, and conclusions reviewed by the author.
