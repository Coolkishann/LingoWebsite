import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import {
  IconBrandAndroid,
  IconBrandGmail,
  IconBrandKotlin,
  IconBrandNodejs,
  IconBrandTelegram,
  IconBrandTypescript,
  IconBrandWhatsapp,
} from "@tabler/icons-react";
import { Check, Keyboard, ShieldCheck, Sparkle, Sparkles } from "lucide-react";

// ------------------------------ | PRIMITIVES | ------------------------------ //

function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative flex min-h-[288px] flex-col overflow-hidden rounded-[20px] border border-[#e6dfd8] bg-[#faf9f5] shadow-[0_1px_2px_rgba(20,20,19,0.04)]",
        className,
      )}
    >
      {children}
    </article>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className="px-6 text-center text-[20px] leading-7 font-medium text-[#141413]">
      {children}
    </h3>
  );
}

function LingoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

// ------------------------------ | CARD 1 — INPUT BOX GRID | ------------------------------ //

function InputBoxGrid() {
  const cols = 5;
  const rows = 3;
  const highlight = 1 * cols + 2; // centre cell

  return (
    <div className="relative flex-1">
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="grid [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_35%,transparent_88%)]"
          style={{
            gridTemplateColumns: `repeat(${cols}, 72px)`,
            gridTemplateRows: `repeat(${rows}, 72px)`,
          }}
        >
          {Array.from({ length: cols * rows }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex size-[72px] items-center justify-center border border-[#e6dfd8]",
                i === highlight && "bg-[#e0e7ff]",
              )}
            >
              {i === highlight && (
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#4f46e5] text-white shadow-sm">
                  <LingoMark className="size-5" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ------------------------------ | CARD 2 — ONE-TAP REWRITE | ------------------------------ //

function OneTapRewriteVisual() {
  return (
    <div className="flex flex-1 flex-col justify-between p-6">
      <div className="space-y-3">
        <div className="rounded-xl border border-[#e6dfd8] bg-[#f5f0e8] px-4 py-3">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#6c6a64]">
            Typed with Gboard
          </span>
          <p className="mt-1 text-sm text-[#3d3d3a]">
            Is thier anu problem with meeting?
          </p>
        </div>

        <div className="flex items-center justify-center gap-2">
          <span className="h-px flex-1 bg-[#ebe6df]" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6dfd8] bg-white px-3 py-1 text-xs font-medium text-[#4f46e5] shadow-sm">
            <Sparkles className="size-3.5" />
            Tap once · Auto-replaced
          </span>
          <span className="h-px flex-1 bg-[#ebe6df]" />
        </div>

        <div className="rounded-xl border border-[#c7d2fe] bg-[#eef2ff] px-4 py-3">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-[#4f46e5]">
            <Check className="size-3" />
            Replaced in box
          </span>
          <p className="mt-1 text-sm font-medium text-[#141413]">
            Is there any problem with the meeting?
          </p>
        </div>
      </div>

      <p className="mt-4 text-center text-sm font-medium text-[#141413]">
        No copy-paste. Keep using Gboard.
      </p>
    </div>
  );
}

// ------------------------------ | CARD 3 — APP ORBIT | ------------------------------ //

function AppOrbit() {
  return (
    <div className="relative flex-1">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-[132px] w-[240px] shrink-0">
          {/* Concentric elliptical rings */}
          <div className="absolute inset-x-3 top-4 bottom-2 rounded-full border border-[#e6dfd8]" />
          <div className="absolute inset-x-10 top-8 bottom-6 rounded-full border border-dashed border-[#c7d2fe]" />

          {/* Center LingoFloat emblem */}
          <div className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#4f46e5] text-white shadow-[0_8px_24px_rgba(79,70,229,0.28)]">
            <LingoMark className="size-7" />
          </div>

          {/* Orbiting App Icons */}
          <div className="absolute top-2 left-6 flex size-9 items-center justify-center rounded-xl border border-[#e6dfd8] bg-[#f5f0e8] text-[#16a34a] shadow-sm">
            <IconBrandWhatsapp className="size-5" />
          </div>
          <div className="absolute top-3 right-6 flex size-9 items-center justify-center rounded-xl border border-[#e6dfd8] bg-[#f5f0e8] text-[#c64545] shadow-sm">
            <IconBrandGmail className="size-5" />
          </div>
          <div className="absolute bottom-1 left-12 flex size-8 items-center justify-center rounded-xl border border-[#e6dfd8] bg-[#f5f0e8] text-[#0284c7] shadow-sm">
            <IconBrandTelegram className="size-4" />
          </div>

          <Sparkle className="absolute top-[74px] right-[30px] size-[13px] fill-[#4f46e5] text-[#4f46e5]" />
          <Sparkle className="absolute top-[18px] left-[104px] size-[10px] fill-[#141413] text-[#141413]" />
        </div>
      </div>
    </div>
  );
}

// ------------------------------ | CARD 4 — CODE EDITOR | ------------------------------ //

function CodeEditor() {
  const lines: ReactNode[] = [
    <>
      <span className="text-indigo-400">POST </span>
      <span className="text-emerald-400">/api/improve</span>
    </>,
    <>
      {"{"}{" "}
      <span className="text-amber-300">&quot;style&quot;</span>:{" "}
      <span className="text-emerald-400">&quot;professional&quot;</span> {"}"}
    </>,
    <>
      <span className="text-neutral-400">// Accessibility replacement</span>
    </>,
    <>
      <span className="text-indigo-400">node</span>.performAction(
    </>,
    <>
      {"  "}
      <span className="text-sky-300">ACTION_SET_TEXT</span>, improved)
    </>,
  ];

  return (
    <div className="relative flex-1">
      <div
        aria-hidden="true"
        className="absolute right-6 bottom-2 left-6 h-40 rounded-3xl bg-[#4f46e5]/15 blur-2xl"
      />

      <div className="absolute right-4 -bottom-6 left-[-14px] overflow-hidden rounded-2xl border border-b-0 border-[#33302b] bg-[#181715] shadow-[0_-8px_30px_rgba(20,20,19,0.12)]">
        <div className="flex items-center justify-between px-4 py-3 pl-6">
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#c64545]" />
              <span className="size-2.5 rounded-full bg-[#d4a017]" />
              <span className="size-2.5 rounded-full bg-[#5db872]" />
            </div>
            <span className="text-xs text-[#a09d96]">LingoAccessibility.kt</span>
          </div>
          <span className="text-xs text-[#a09d96]">Groq + Kotlin</span>
        </div>
        <div className="border-t border-[#2b2925]" />
        <pre className="overflow-hidden px-5 py-4 font-mono text-[13px] leading-6 text-[#faf9f5]">
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}

// ------------------------------ | CARD 5 — TECH BELT | ------------------------------ //

const TECH_BELT_PATH =
  "M-40 172C20 172 55 112 185.5 112C316 112 351 172 411 172";
const TECH_BELT_DURATION = 22;
const TECH_BELT_RIDERS = 6;

const techIcons = [
  {
    name: "android",
    node: <IconBrandAndroid className="size-8 text-white" />,
    bg: "bg-[#3DDC84]",
  },
  {
    name: "kotlin",
    node: <IconBrandKotlin className="size-7 text-white" />,
    bg: "bg-[#4f46e5]",
  },
  {
    name: "nodejs",
    node: <IconBrandNodejs className="size-8 text-white" />,
    bg: "bg-[#181715]",
  },
  {
    name: "typescript",
    node: <IconBrandTypescript className="size-8 text-white" />,
    bg: "bg-[#3178C6]",
  },
  {
    name: "gboard",
    node: <Keyboard className="size-7 text-white" />,
    bg: "bg-[#3730a3]",
  },
  {
    name: "privacy",
    node: <ShieldCheck className="size-7 text-white" />,
    bg: "bg-[#181715]",
  },
];

function TechBelt() {
  const step = TECH_BELT_DURATION / TECH_BELT_RIDERS;

  return (
    <div className="relative flex-1">
      <div className="px-6 pt-6 text-center">
        <span className="text-xs font-medium uppercase tracking-wider text-[#6c6a64]">
          Native Android + Node.js
        </span>
      </div>

      <svg
        viewBox="0 0 371 220"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full motion-reduce:hidden"
      >
        {Array.from({ length: TECH_BELT_RIDERS }).map((_, i) => {
          const icon = techIcons[i % techIcons.length];
          return (
            <g key={`${icon.name}-${i}`}>
              <animateMotion
                dur={`${TECH_BELT_DURATION}s`}
                begin={`${-i * step}s`}
                repeatCount="indefinite"
                calcMode="linear"
                rotate="auto"
                path={TECH_BELT_PATH}
              />
              <foreignObject
                x="-30"
                y="-30"
                width="60"
                height="60"
                className="overflow-visible"
              >
                <div
                  className={cn(
                    "flex size-[60px] items-center justify-center rounded-[16px] shadow-[0_12px_28px_rgba(20,20,19,0.2)]",
                    icon.bg,
                  )}
                >
                  {icon.node}
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-0 hidden items-center justify-center gap-3 motion-reduce:flex"
      >
        {techIcons.map((icon) => (
          <div
            key={icon.name}
            className={cn(
              "flex size-[50px] items-center justify-center rounded-[14px] shadow-md",
              icon.bg,
            )}
          >
            {icon.node}
          </div>
        ))}
      </div>
    </div>
  );
}

// ------------------------------ | CARD 6 — TONE SWITCHER | ------------------------------ //

function TonePillsVisual() {
  const tones = [
    { label: "Improve", active: true },
    { label: "Natural", active: false },
    { label: "Professional", active: false },
    { label: "Casual", active: false },
    { label: "Shorten", active: false },
    { label: "Hinglish -> EN", active: false },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between p-6">
      <div className="flex flex-wrap justify-center gap-2 pt-3">
        {tones.map((t) => (
          <span
            key={t.label}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-transform duration-300",
              t.active
                ? "border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm"
                : "border-[#e6dfd8] bg-[#f5f0e8] text-[#3d3d3a]",
            )}
          >
            {t.label}
          </span>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[#e6dfd8] bg-[#efe9de] p-3 text-center">
        <p className="text-xs text-[#6c6a64]">
          Set your tone once inside the LingoFloat app.
        </p>
      </div>
    </div>
  );
}

// ------------------------------ | FEATURE BENTO GRID | ------------------------------ //

export default function Feature() {
  return (
    <section id="features" className="bg-[#f5f0e8] px-4 py-20 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5">
        <div className="mb-6 max-w-2xl">
          <span className="inline-block text-xs font-medium uppercase tracking-[1.5px] text-[#6c6a64]">
            Built for daily typing
          </span>
          <h2 className="mt-2 font-display text-4xl font-normal tracking-[-0.02em] text-[#141413] sm:text-5xl">
            Everything stays simple until you tap.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr_1fr]">
          <Card className="pt-8">
            <Title>Appears only when an input box opens</Title>
            <InputBoxGrid />
          </Card>

          <Card>
            <h3 className="sr-only">One-tap replacement inside Gboard</h3>
            <OneTapRewriteVisual />
          </Card>

          <Card className="pb-7">
            <AppOrbit />
            <Title>Works across WhatsApp, Gmail &amp; Telegram</Title>
          </Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="min-h-[264px] pt-6">
            <Title>Stateless Groq proxy. Zero stored text.</Title>
            <CodeEditor />
          </Card>

          <Card className="min-h-[264px]">
            <h3 className="sr-only">
              Built with Android, Kotlin, Node.js, TypeScript, Gboard, and
              on-tap privacy
            </h3>
            <TechBelt />
          </Card>

          <Card className="min-h-[264px]">
            <h3 className="sr-only">Eight tones tuned inside the app</h3>
            <TonePillsVisual />
          </Card>
        </div>
      </div>
    </section>
  );
}
