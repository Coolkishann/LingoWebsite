import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function CutoutPhoneFrame({
  children,
  className,
  screenClassName,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[300px] aspect-[583/700] select-none overflow-hidden",
        className,
      )}
    >
      {/* Screen content sits inside the transparent opening of iphone-cutout.png */}
      <div
        className={cn(
          "absolute inset-x-[15.6%] top-[13.5%] bottom-0 z-10 overflow-hidden rounded-t-[36px] bg-canvas",
          screenClassName,
        )}
      >
        {children}
      </div>

      {/* Transparent titanium bezel + Dynamic Island + status bar overlay */}
      <img
        src="/images/iphone-cutout.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none relative z-20 block h-full w-full object-contain"
      />
    </div>
  );
}

/**
 * Transparent cutout iPhone mockup showing the LingoFloat Splash Screen
 * (logo + app name on warm cream canvas).
 */
export function SplashPhoneMockup({ className }: { className?: string }) {
  return (
    <CutoutPhoneFrame className={className}>
      <div className="flex h-full flex-col items-center justify-between px-5 pt-16 pb-8 text-center">
        <div className="h-2" />

        <div className="flex flex-col items-center gap-4">
          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute size-24 rounded-[26px] bg-lingo/20"
            />
            <div className="relative flex size-[72px] items-center justify-center rounded-[20px] bg-lingo text-white shadow-[0_10px_28px_rgba(79,70,229,0.28)]">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true">
                <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
              </svg>
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-display text-[28px] leading-none tracking-[-0.02em] text-[#141413]">
              LingoFloat
            </p>
            <p className="text-[12px] text-[#6c6a64]">
              Write better English anywhere
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e6dfd8] bg-[#f5f0e8] px-3 py-1 text-[11px] font-medium text-[#3d3d3a]">
          <span className="size-1.5 rounded-full bg-[#5db872]" />
          Works alongside Gboard
        </div>
      </div>
    </CutoutPhoneFrame>
  );
}

/**
 * Transparent cutout iPhone mockup for the CTA section displaying:
 * "Say It Better. Write It Smarter."
 */
export function CtaCutoutPhone({ className }: { className?: string }) {
  return (
    <CutoutPhoneFrame className={cn("max-w-[310px]", className)}>
      <div className="flex h-full flex-col justify-between px-4 pt-14 pb-6">
        <div className="flex items-center justify-between border-b border-[#ebe6df] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex size-5 items-center justify-center rounded-md bg-lingo text-white">
              <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
                <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
              </svg>
            </span>
            <span className="text-[12px] font-semibold text-[#141413]">LingoFloat</span>
          </div>
          <span className="rounded-full bg-lingo-soft px-2 py-0.5 text-[10px] font-medium text-lingo">
            Active
          </span>
        </div>

        <div className="my-auto rounded-2xl border border-[#e6dfd8] bg-[#f5f0e8] p-4 text-center shadow-sm">
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6c6a64]">
            One-Tap Polish
          </p>
          <p className="mt-2 font-display text-[24px] leading-[1.15] tracking-[-0.02em] text-[#141413]">
            Say It Better.
            <br />
            <span className="text-lingo">Write It Smarter.</span>
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lingo px-3 py-1 text-[10px] font-medium text-white">
            <span>Auto-replaced in box</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#e6dfd8] bg-white px-3 py-2 text-[11px] text-[#6c6a64]">
          No app switching · Keeps Gboard
        </div>
      </div>
    </CutoutPhoneFrame>
  );
}
