'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Check, Cpu, House, KeyRound, Pause, Play, Server, ShieldCheck } from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';
import type { EngineeringScene, SceneNodeIcon } from '@/data/engineering-scenes';

const NODE_ICONS: Record<SceneNodeIcon, typeof ShieldCheck> = {
  shield: ShieldCheck,
  key: KeyRound,
  home: House,
  bot: Bot,
};

interface EngineeringShowcaseProps {
  locale: Locale;
  scenes: EngineeringScene[];
}

function formatClock(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function EngineeringShowcase({ locale, scenes }: EngineeringShowcaseProps) {
  const copy = UI_COPY[locale].engineering;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0.28); // Start mid-first-transition for immediate visual clarity
  const [onScreen, setOnScreen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const scene = scenes[sceneIdx] ?? scenes[0];
  const NodeIcon = NODE_ICONS[scene.nodeIcon];
  const stepCount = scene.steps.length;

  // Respect reduced-motion: start paused, the user can still press play.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  // Only tick while the player is visible; otherwise it re-renders 60×/s for nothing.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !onScreen) return;

    let rafId = 0;
    let lastTs = performance.now();
    const durationMs = scene.durationSec * 1000;

    const tick = (now: number) => {
      const dt = now - lastTs;
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt / durationMs;
        return next >= 1 ? next - 1 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, onScreen, scene.durationSec]);

  const activeStepIdx = Math.min(stepCount - 1, Math.floor(progress * stepCount));
  const stepSpan = 1 / stepCount;
  const stepLocalProgress = Math.min(
    1,
    Math.max(0, (progress - activeStepIdx * stepSpan) / stepSpan)
  );
  const activeStep = scene.steps[activeStepIdx] ?? scene.steps[0];
  const elapsedSec = progress * scene.durationSec;

  const selectScene = (idx: number) => {
    setSceneIdx(idx);
    setProgress(0.06);
    setPlaying(true);
  };

  const jumpToStep = (idx: number) => {
    setProgress(idx / stepCount + 0.01);
  };

  return (
    <section ref={sectionRef} id="ingenieria" className="border-b border-carbon-border bg-carbon text-cream">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24 lg:pr-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-stone">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-cream sm:text-[40px] sm:leading-[1.15]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-stone/80 sm:text-[18px]">
              {copy.subtitle}
            </p>
          </div>

          {/* Scene selector tabs */}
          <div className="flex flex-wrap gap-2">
            {scenes.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectScene(idx)}
                className={`rounded-[4px] border px-3 py-2 font-mono text-xs transition-colors ${
                  idx === sceneIdx
                    ? 'border-cream bg-cream text-carbon'
                    : 'border-carbon-border bg-carbon-elevated text-stone hover:border-stone'
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Player stage: code panel → gateway node → output panel */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-carbon-border carbon-dot-grid">
          {/* Top player metadata bar */}
          <div className="flex items-center justify-between border-b border-carbon-border/80 bg-carbon/80 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-pulse" aria-hidden="true" />
              <span className="font-mono text-xs text-stone">
                <span className="text-cream">{scene.org}</span>
                <span className="block sm:inline">
                  <span className="hidden sm:inline"> · </span>
                  {scene.title}
                </span>
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-graphite">
              {formatClock(elapsedSec)} / {formatClock(scene.durationSec)}
            </span>
          </div>

          {/* Main 3-zone diagram */}
          <div className="px-4 py-8 sm:px-8 sm:py-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-11 lg:gap-4">
              {/* Left code panel */}
              <div className="lg:col-span-5">
                <div className="rounded-[4px] border border-carbon-border bg-carbon">
                  <div className="flex items-center justify-between border-b border-carbon-border px-4 py-2.5">
                    <span className="flex items-center gap-2 font-mono text-xs text-cream">
                      <Cpu className="h-3.5 w-3.5 text-stone" />
                      {scene.sourceFile}
                    </span>
                    <span className="font-mono text-[11px] text-graphite">{scene.sourceRole}</span>
                  </div>

                  <div className="space-y-1 p-4 font-mono text-xs leading-[1.65] sm:text-[13px]">
                    {scene.codeLines.map((line, lineIdx) => {
                      const isActiveLine = activeStep.activeLines.includes(lineIdx);
                      const isLastActive =
                        isActiveLine &&
                        lineIdx === activeStep.activeLines[activeStep.activeLines.length - 1];
                      return (
                        <div
                          key={`${scene.id}-l-${lineIdx}`}
                          className={`flex items-start gap-3 rounded-[2px] px-2 py-0.5 transition-colors duration-200 ${
                            isActiveLine
                              ? 'bg-carbon-elevated text-cream'
                              : 'text-graphite'
                          }`}
                        >
                          <span className="w-4 shrink-0 select-none text-right text-[11px] tabular-nums opacity-50">
                            {lineIdx + 1}
                          </span>
                          <code className="break-all">
                            {isActiveLine && (
                              <span className="mr-1.5 text-success" aria-hidden="true">
                                ✓
                              </span>
                            )}
                            {line}
                            {isLastActive && playing && (
                              <span
                                className="ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] bg-pulse"
                                aria-hidden="true"
                              />
                            )}
                          </code>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Center gateway node + dashed signal lines */}
              <div className="flex flex-col items-center justify-center lg:col-span-1">
                <div className="flex w-full items-center justify-center gap-2">
                  <div className="hidden h-px flex-1 border-t border-dashed border-graphite lg:block" />
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-stone/40 bg-carbon-elevated">
                    <NodeIcon
                      className={`h-5 w-5 ${
                        activeStep.gatewayStatus === 'success'
                          ? 'text-success'
                          : 'text-pulse'
                      }`}
                    />
                  </div>
                  <div className="hidden h-px flex-1 border-t border-dashed border-graphite lg:block" />
                </div>

                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                  {activeStep.gatewayTitle}
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-[4px] border border-carbon-border bg-carbon px-2.5 py-1 font-mono text-[11px] text-cream">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeStep.gatewayStatus === 'success' ? 'bg-success' : 'bg-pulse'
                    }`}
                  />
                  <span className="whitespace-nowrap">{activeStep.gatewayBadge}</span>
                </div>
              </div>

              {/* Right telemetry / output panel */}
              <div className="lg:col-span-5">
                <div className="rounded-[4px] border border-carbon-border bg-carbon">
                  <div className="flex items-center justify-between border-b border-carbon-border px-4 py-2.5">
                    <span className="flex items-center gap-2 font-mono text-xs text-cream">
                      <Server className="h-3.5 w-3.5 text-stone" />
                      {scene.targetName}
                    </span>
                    <span className="font-mono text-[11px] text-graphite">{scene.targetRole}</span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between border-b border-carbon-border pb-2.5">
                      <span className="font-mono text-xs font-medium text-cream">
                        {activeStep.outputHeader}
                      </span>
                      <span className="font-mono text-[11px] text-stone">
                        {activeStep.outputSubheader}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5 font-mono text-xs">
                      {activeStep.outputLines.map((row) => (
                        <div
                          key={row.key}
                          className="flex items-center justify-between gap-4 border-b border-carbon-border/50 pb-2 last:border-b-0 last:pb-0"
                        >
                          <span className="text-graphite">{row.key}</span>
                          <span
                            className={`inline-flex items-center gap-1.5 text-right ${
                              row.tone === 'success'
                                ? 'text-cream'
                                : row.tone === 'pulse'
                                  ? 'text-pulse'
                                  : 'text-stone'
                            }`}
                          >
                            {row.tone === 'success' && (
                              <Check className="h-3.5 w-3.5 text-success" />
                            )}
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Single-line narrative subtitle */}
            <p className="mt-8 text-center text-sm font-medium text-cream sm:text-base">
              {activeStep.caption}
            </p>

            {/* Timeline scrubber bar */}
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? copy.pauseLabel : copy.playLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-carbon-border bg-carbon-elevated text-cream transition-colors hover:border-stone"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>

              <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                {scene.steps.map((step, sIdx) => {
                  const isDone = sIdx < activeStepIdx;
                  const isCurrent = sIdx === activeStepIdx;
                  const fillPct = isDone ? 100 : isCurrent ? stepLocalProgress * 100 : 0;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => jumpToStep(sIdx)}
                      className="text-left focus:outline-none"
                    >
                      <span
                        className={`block font-mono text-xs transition-colors ${
                          isCurrent ? 'font-medium text-cream' : 'text-graphite hover:text-stone'
                        }`}
                      >
                        {step.label}
                      </span>
                      <div className="mt-2 h-[2px] w-full bg-carbon-border">
                        <div
                          className="h-full bg-pulse transition-[width] duration-75"
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom ecosystem strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-carbon-border bg-carbon px-4 py-3 sm:px-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
              {copy.worksWithLabel}
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-stone">
              {scene.stackBadges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
