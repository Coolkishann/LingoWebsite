import { useEffect, useRef, useState } from "react";
import { Check, Menu, X } from "lucide-react";

import Feature from "@/components/ui/block-feature";
import {
  CtaCutoutPhone,
  SplashPhoneMockup,
} from "@/components/ui/iphone-mockups";
import {
  PrivacyFlowCard,
  PrivacyRetentionCard,
} from "@/components/ui/privacy-visuals";
import { ShaderBackground } from "@/components/ui/subh";
import { cn } from "@/lib/utils";

type CategoryKey = "everyday" | "work" | "rewrite" | "hinglish";

interface ToneItem {
  id: string;
  category: CategoryKey;
  title: string;
  subtitle: string;
  input: string;
  output: string;
}

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "everyday", label: "Everyday" },
  { key: "work", label: "Work" },
  { key: "rewrite", label: "Rewrite" },
  { key: "hinglish", label: "Hinglish" },
];

const TONES: ToneItem[] = [
  {
    id: "improve",
    category: "everyday",
    title: "Improve",
    subtitle: "Fix grammar & sentence flow",
    input: "Is thier anu problem with meeting?",
    output: "Is there any problem with the meeting?",
  },
  {
    id: "natural",
    category: "everyday",
    title: "Natural",
    subtitle: "Sound fluent and effortless",
    input: "Tell me when you are free for call.",
    output: "Let me know whenever you're free for a quick call.",
  },
  {
    id: "casual",
    category: "everyday",
    title: "Casual",
    subtitle: "Friendly & relaxed tone",
    input: "Can we meet tomorrow at 12 for lunch?",
    output: "Hey, are you free for lunch tomorrow? Let's do 12 if that works for you!",
  },
  {
    id: "professional",
    category: "work",
    title: "Professional",
    subtitle: "Clear corporate & email tone",
    input: "I am not coming today because i have some personal work.",
    output: "I won't be able to make it today due to personal commitments.",
  },
  {
    id: "expand",
    category: "work",
    title: "Expand",
    subtitle: "Add clarity and polite detail",
    input: "Will check and update you.",
    output: "I'll review this shortly and follow up with an update as soon as it's ready.",
  },
  {
    id: "rephrase",
    category: "rewrite",
    title: "Rephrase",
    subtitle: "Fresh wording, same meaning",
    input: "Please send me the file as soon as possible.",
    output: "Could you share the file with me at your earliest convenience?",
  },
  {
    id: "shorten",
    category: "rewrite",
    title: "Shorten",
    subtitle: "Concise and straight to the point",
    input: "I wanted to reach out and let you know that I am running about 10 minutes late.",
    output: "Running about 10 minutes late!",
  },
  {
    id: "hinglish",
    category: "hinglish",
    title: "Hinglish -> EN",
    subtitle: "Convert Hinglish to natural English",
    input: "Bhai aaj meeting thoda late kar sakte hain kya?",
    output: "Hey, could we push today's meeting back a little?",
  },
];

function useRevealInView() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll<HTMLElement>(".reveal-on-scroll"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}

function LingoLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

export default function App() {
  const rootRef = useRevealInView();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("everyday");
  const [activeToneId, setActiveToneId] = useState<string>("improve");
  const [showInstallSteps, setShowInstallSteps] = useState(false);

  const filteredTones = TONES.filter((t) => t.category === activeCategory);
  const selectedTone =
    TONES.find((t) => t.id === activeToneId) ?? filteredTones[0] ?? TONES[0];

  const handleSelectCategory = (cat: CategoryKey) => {
    setActiveCategory(cat);
    const first = TONES.find((t) => t.category === cat);
    if (first && !TONES.some((t) => t.id === activeToneId && t.category === cat)) {
      setActiveToneId(first.id);
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-canvas text-[#3d3d3a]">
      {/* Transparent Top Navigation */}
      <header className="fixed inset-x-0 top-0 z-40 h-16 bg-transparent">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 px-6">
          <a href="#top" className="inline-flex items-center gap-2.5 text-[#141413]">
            <span className="flex size-7 items-center justify-center rounded-[7px] bg-lingo text-white shadow-sm">
              <LingoLogo className="size-4" />
            </span>
            <span className="text-[16px] font-semibold tracking-[-0.02em]">
              LingoFloat
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            <a href="#features" className="text-sm font-medium text-[#141413]/80 hover:text-[#141413]">
              Features
            </a>
            <a href="#screens" className="text-sm font-medium text-[#141413]/80 hover:text-[#141413]">
              App Preview
            </a>
            <a href="#tones" className="text-sm font-medium text-[#141413]/80 hover:text-[#141413]">
              Tones
            </a>
            <a href="#privacy" className="text-sm font-medium text-[#141413]/80 hover:text-[#141413]">
              Privacy
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/assets/Lingo.apk"
              download="LingoFloat.apk"
              className="hidden h-9 items-center justify-center rounded-lg bg-lingo px-4 text-sm font-medium text-white shadow-sm active:bg-lingo-active md:inline-flex"
            >
              Get APK
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-[#e6dfd8]/80 bg-canvas/70 text-[#141413] backdrop-blur-sm md:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-canvas/98 px-6 pt-20 pb-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-3">
            {[
              { href: "#features", label: "Features" },
              { href: "#screens", label: "App Preview" },
              { href: "#tones", label: "Tones" },
              { href: "#privacy", label: "Privacy" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#ebe6df] py-3 text-base font-medium text-[#141413]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/assets/Lingo.apk"
              download="LingoFloat.apk"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-lingo px-5 text-sm font-medium text-white"
            >
              Download LingoFloat APK
            </a>
          </div>
        </div>
      )}

      <main id="top">
        {/* Hero Band with ShaderBackground + Handheld Mockup anchored flush right/bottom */}
        <section className="relative overflow-hidden border-b border-[#ebe6df] bg-canvas lg:min-h-[740px]">
          <ShaderBackground className="pointer-events-none absolute inset-0 h-full w-full opacity-55" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#faf9f5]/70 via-[#faf9f5]/60 to-[#faf9f5]"
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-28 pb-10 lg:pt-36 lg:pb-28">
            <div className="max-w-[540px]">
              <span className="inline-block rounded-full border border-[#e6dfd8] bg-[#efe9de]/90 px-3.5 py-1 text-[13px] font-medium text-[#141413]">
                Android 10+ · Keeps Gboard intact
              </span>

              <h1 className="mt-5 font-display text-[2.6rem] leading-[1.04] font-normal tracking-[-0.03em] text-[#141413] sm:text-[3.5rem] lg:text-[4rem]">
                Better English, right inside the app you are typing in.
              </h1>

              <p className="mt-6 max-w-[500px] text-[17px] leading-[1.6] text-[#3d3d3a]">
                Type in WhatsApp, Gmail, or Telegram with Gboard as usual. Tap the
                subtle floating button once—LingoFloat rewrites your message and
                replaces it directly inside the input box.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/assets/Lingo.apk"
                  download="LingoFloat.apk"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-lingo px-5 text-sm font-medium text-white active:bg-lingo-active"
                >
                  Download APK
                </a>
                <a
                  href="#screens"
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-[#e6dfd8] bg-canvas/90 px-5 text-sm font-medium text-[#141413] active:bg-surface-soft"
                >
                  Preview screens
                </a>
              </div>

              <p className="mt-4 text-[13px] text-[#6c6a64]">
                No custom keyboard to install. Appears only when an input box opens.
              </p>
            </div>
          </div>

          {/* Flush bottom-right handheld mockup bounded below navbar so top never clips */}
          <div className="relative z-10 flex justify-end lg:pointer-events-none lg:absolute lg:top-20 lg:right-0 lg:bottom-0 lg:items-end">
            <img
              src="/images/LingoFloat App Handheld Mockup.png"
              alt="Hand holding phone showing LingoFloat Style screen"
              className="block h-auto w-[86%] max-w-[440px] object-contain object-right-bottom drop-shadow-[0_24px_48px_rgba(20,20,19,0.14)] lg:h-full lg:max-h-[650px] lg:w-auto lg:max-w-none"
            />
          </div>
        </section>

        {/* Bento Grid Component (src/components/ui/block-feature.tsx) */}
        <Feature />

        {/* App Showcase with Scroll-In CSS Animations + Splash Screen Mockup */}
        <section id="screens" className="bg-canvas px-6 py-24">
          <div className="mx-auto max-w-[1200px]">
            <div className="reveal-on-scroll max-w-2xl">
              <span className="inline-block text-xs font-medium uppercase tracking-[1.5px] text-[#6c6a64]">
                Inside the app
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal tracking-[-0.02em] text-[#141413] sm:text-5xl">
                Warm cream clarity. Zero clutter.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.55] text-[#6c6a64]">
                Every control lives cleanly inside three minimal views: the Splash launch,
                the Home permission &amp; word-count dashboard, and the Tone selector.
              </p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:items-stretch">
              {/* 1. Transparent Splash Screen iPhone Mockup */}
              <div className="reveal-on-scroll flex flex-col items-center justify-between overflow-hidden rounded-[20px] border border-[#e6dfd8] bg-[#f5f0e8] px-6 pt-8 pb-0">
                <div className="mb-6 text-center">
                  <span className="rounded-full bg-[#e0e7ff] px-3 py-1 text-xs font-medium text-lingo">
                    Splash screen
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-[#141413]">
                    Instant launch branding
                  </h3>
                  <p className="mt-1 text-sm text-[#6c6a64]">
                    Clean logo &amp; wordmark on warm cream canvas.
                  </p>
                </div>
                <SplashPhoneMockup className="mt-auto max-w-[260px]" />
              </div>

              {/* 2. Home Dashboard Phone Mockup (flush to bottom edge) */}
              <div
                className="reveal-on-scroll flex flex-col items-center justify-between overflow-hidden rounded-[20px] border border-[#e6dfd8] bg-[#efe9de] px-4 pt-8 pb-0"
                style={{ transitionDelay: "120ms" }}
              >
                <div className="mb-4 px-2 text-center">
                  <span className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-[#141413]">
                    Home dashboard
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-[#141413]">
                    Permissions &amp; local counter
                  </h3>
                  <p className="mt-1 text-sm text-[#6c6a64]">
                    Start or pause the floating icon in one tap.
                  </p>
                </div>
                <img
                  src="/images/LingoFloat App Phone Mockup.png"
                  alt="LingoFloat Home screen showing word counter and permissions"
                  className="mt-auto block h-auto w-[112%] max-w-[390px] translate-x-[7%] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,20,19,0.12)]"
                />
              </div>

              {/* 3. Upright Tone Selector iPhone Mockup */}
              <div
                className="reveal-on-scroll flex flex-col items-center justify-between rounded-[20px] border border-[#e6dfd8] bg-[#f5f0e8] px-6 pt-8 pb-6"
                style={{ transitionDelay: "220ms" }}
              >
                <div className="mb-6 text-center">
                  <span className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-[#141413]">
                    Style selector
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-[#141413]">
                    Tune your tone in the app
                  </h3>
                  <p className="mt-1 text-sm text-[#6c6a64]">
                    Choose Everyday, Work, Rewrite, or Hinglish.
                  </p>
                </div>
                <img
                  src="/images/LingoFloat iPhone App Mockup.png"
                  alt="LingoFloat Style tab showing Everyday tones"
                  className="h-auto w-full max-w-[235px] object-contain drop-shadow-[0_18px_36px_rgba(20,20,19,0.12)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Tones Explorer */}
        <section id="tones" className="bg-[#f5f0e8] px-6 py-24">
          <div className="mx-auto max-w-[1200px]">
            <div className="reveal-on-scroll max-w-2xl">
              <span className="inline-block text-xs font-medium uppercase tracking-[1.5px] text-[#6c6a64]">
                Writing Tones
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal tracking-[-0.02em] text-[#141413] sm:text-5xl">
                Eight tones configured inside the app.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.55] text-[#6c6a64]">
                Names, numbers, dates, and URLs stay intact while grammar, phrasing,
                or Hinglish-to-English clarity improves automatically.
              </p>
            </div>

            <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
              <div>
                <div
                  className="mb-4 inline-flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Tone categories"
                >
                  {CATEGORIES.map((cat) => {
                    const isSelected = cat.key === activeCategory;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectCategory(cat.key)}
                        className={cn(
                          "rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors",
                          isSelected
                            ? "border-[#e6dfd8] bg-[#e8e0d2] text-[#141413]"
                            : "border-transparent text-[#6c6a64] hover:text-[#141413]",
                        )}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="overflow-hidden rounded-xl border border-[#e6dfd8] bg-canvas">
                  {filteredTones.map((tone, idx) => {
                    const isSelected = tone.id === selectedTone.id;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setActiveToneId(tone.id)}
                        className={cn(
                          "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors",
                          idx > 0 && "border-t border-[#ebe6df]",
                          isSelected ? "bg-[#efe9de]" : "bg-canvas hover:bg-[#f5f0e8]",
                        )}
                      >
                        <div>
                          <span className="block text-[15px] font-medium text-[#141413]">
                            {tone.title}
                          </span>
                          <span className="block text-[13px] text-[#6c6a64]">
                            {tone.subtitle}
                          </span>
                        </div>
                        {isSelected && (
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lingo text-white">
                            <Check className="size-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="reveal-on-scroll rounded-xl border border-[#e6dfd8] bg-canvas p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium text-[#141413]">
                      {selectedTone.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#6c6a64]">
                      {selectedTone.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-lingo px-3 py-1 text-xs font-medium text-white">
                    Active tone
                  </span>
                </div>

                <div className="mt-6 rounded-xl border border-[#e6dfd8] bg-[#f5f0e8] p-6">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-[#6c6a64]">
                      Draft typed in app
                    </span>
                    <p className="mt-1.5 text-[15px] text-[#3d3d3a]">
                      {selectedTone.input}
                    </p>
                  </div>
                  <div className="my-4 h-px bg-[#e6dfd8]" />
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-lingo">
                      Replaced by LingoFloat
                    </span>
                    <p className="mt-1.5 text-[15px] font-medium text-[#141413]">
                      {selectedTone.output}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy by Default Section — Visual Diagram Cards matching reference */}
        <section id="privacy" className="bg-[#181715] px-6 py-24 text-[#faf9f5]">
          <div className="mx-auto max-w-[1200px]">
            <div className="reveal-on-scroll max-w-2xl">
              <span className="inline-block text-xs font-medium uppercase tracking-[1.5px] text-[#a09d96]">
                Privacy by default
              </span>
              <h2 className="mt-2 font-display text-4xl font-normal tracking-[-0.02em] text-[#faf9f5] sm:text-5xl">
                Only reads what you ask it to fix.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.55] text-[#a09d96]">
                Strict boundaries are enforced inside the Accessibility Service so your
                messages stay private.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <PrivacyFlowCard />
              <PrivacyRetentionCard />
            </div>
          </div>
        </section>

        {/* Atmospheric Bottom Band: CTA + Transparent Footer */}
        <div className="relative overflow-hidden bg-canvas">
          <ShaderBackground className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#faf9f5] via-[#faf9f5]/75 to-[#faf9f5]/60"
          />

          {/* CTA Section — "Say It Better. Write It Smarter." with transparent cutted iPhone */}
          <section id="download" className="relative z-10 px-6 pt-24 pb-12">
            <div className="mx-auto max-w-[1200px]">
              <div className="reveal-on-scroll relative overflow-hidden rounded-[20px] bg-lingo px-8 pt-12 text-white sm:px-12 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10 lg:pt-14">
                <div className="pb-12 lg:pb-14">
                  <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-white">
                    Android 10+ Private APK
                  </span>
                  <h2 className="mt-4 font-display text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-white sm:text-5xl">
                    Say It Better. Write It Smarter.
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
                    Install LingoFloat on your phone, enable Display over other apps and
                    Accessibility once, and improve your writing everywhere you use Gboard.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="/assets/Lingo.apk"
                      download="LingoFloat.apk"
                      className="inline-flex h-11 items-center justify-center rounded-lg bg-canvas px-5 text-sm font-medium text-[#141413] active:bg-[#efe9de]"
                    >
                      Download APK
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowInstallSteps((v) => !v)}
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10"
                    >
                      {showInstallSteps ? "Hide Setup Steps" : "How to Install"}
                    </button>
                  </div>

                  {showInstallSteps && (
                    <div className="mt-6 rounded-xl border border-white/20 bg-white/10 p-4 text-sm text-white/95 backdrop-blur-sm">
                      <ol className="list-inside list-decimal space-y-1.5">
                        <li>Open the downloaded LingoFloat.apk and install on Android 10+.</li>
                        <li>Pick your preferred writing tone inside the LingoFloat app.</li>
                        <li>Select any text in WhatsApp, Gmail, or Telegram and tap LingoFloat.</li>
                      </ol>
                    </div>
                  )}
                </div>

                {/* Transparent cutted iPhone rising from the bottom edge */}
                <div className="flex justify-center lg:justify-end">
                  <CtaCutoutPhone className="max-w-[290px] translate-y-2 drop-shadow-[0_24px_48px_rgba(20,20,19,0.28)]" />
                </div>
              </div>
            </div>
          </section>

          {/* Transparent Footer (matching light atmospheric reference) */}
          <footer className="relative z-10 bg-transparent px-6 pt-14 pb-12 text-[#6c6a64]">
            <div className="mx-auto max-w-[1200px]">
              <div className="grid gap-10 border-b border-[#e6dfd8]/70 pb-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-[#141413]">
                    <span className="flex size-7 items-center justify-center rounded-[7px] bg-lingo text-white">
                      <LingoLogo className="size-4" />
                    </span>
                    <span>LingoFloat</span>
                  </div>
                  <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-[#6c6a64]">
                    Say it better and write it smarter—right inside any Android app
                    alongside Gboard.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 text-sm">
                  <h4 className="mb-1 text-[13px] font-semibold text-[#141413]">Product</h4>
                  <a href="#features" className="hover:text-[#141413]">Features</a>
                  <a href="#screens" className="hover:text-[#141413]">App Preview</a>
                  <a href="#tones" className="hover:text-[#141413]">Writing Tones</a>
                  <a href="#privacy" className="hover:text-[#141413]">Privacy</a>
                </div>

                <div className="flex flex-col gap-2.5 text-sm">
                  <h4 className="mb-1 text-[13px] font-semibold text-[#141413]">Capabilities</h4>
                  <span>One-tap replacement</span>
                  <span>Hinglish to English</span>
                  <span>Custom bubble size</span>
                  <span>Adjustable opacity</span>
                </div>

                <div className="flex flex-col gap-2.5 text-sm">
                  <h4 className="mb-1 text-[13px] font-semibold text-[#141413]">Platform</h4>
                  <span>Android 10+</span>
                  <span>Works with Gboard</span>
                  <span>Private APK</span>
                  <span>v1.0.0</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[13px] text-[#8e8b82]">
                <span>LingoFloat · Say It Better. Write It Smarter.</span>
                <span>Works alongside Gboard</span>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
