export function PrivacyFlowCard() {
  return (
    <div className="reveal-on-scroll flex flex-col justify-between rounded-2xl border border-[#2f2c27] bg-[#1c1b18] p-7 sm:p-9">
      <div className="relative flex min-h-[190px] items-center justify-center">
        <div className="grid w-full max-w-[460px] grid-cols-[auto_1fr_auto] items-center gap-0">
          {/* Left stacked input boundary pills */}
          <div className="flex flex-col gap-3.5">
            {["Explicit tap only", "Ignore passwords", "Pause anytime"].map(
              (label) => (
                <div
                  key={label}
                  className="rounded-lg border border-[#818cf8]/45 bg-[#252320] px-3.5 py-2 text-center text-xs font-medium text-[#faf9f5] shadow-[0_0_20px_rgba(79,70,229,0.08)]"
                >
                  {label}
                </div>
              ),
            )}
          </div>

          {/* Smooth converging Bezier SVG connectors */}
          <svg
            viewBox="0 0 120 132"
            fill="none"
            className="h-[132px] w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 18 C52 18, 56 66, 120 66"
              stroke="#818cf8"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
            <path
              d="M0 66 L120 66"
              stroke="#818cf8"
              strokeOpacity="0.6"
              strokeWidth="1.25"
            />
            <path
              d="M0 114 C52 114, 56 66, 120 66"
              stroke="#818cf8"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
          </svg>

          {/* Right target node */}
          <div className="rounded-xl border border-[#818cf8]/60 bg-[#252320] px-5 py-3.5 text-center text-sm font-medium text-[#faf9f5] shadow-[0_0_28px_rgba(79,70,229,0.18)]">
            Active field only
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#2b2925] pt-4">
        <div>
          <h3 className="text-base font-medium text-[#faf9f5]">
            Strict capture gate
          </h3>
          <p className="mt-0.5 text-sm text-[#a09d96]">
            Never monitors typing in the background; skips password nodes automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

export function PrivacyRetentionCard() {
  return (
    <div
      className="reveal-on-scroll flex flex-col justify-between rounded-2xl border border-[#2f2c27] bg-[#1c1b18] p-7 sm:p-9"
      style={{ transitionDelay: "100ms" }}
    >
      <div className="relative flex min-h-[190px] flex-col justify-center">
        <svg
          viewBox="0 0 380 150"
          fill="none"
          className="h-[160px] w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lingoAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal reference gridlines */}
          <line x1="12" y1="22" x2="368" y2="22" stroke="#33302b" strokeWidth="1" />
          <line x1="12" y1="58" x2="368" y2="58" stroke="#33302b" strokeWidth="1" />
          <line x1="12" y1="94" x2="368" y2="94" stroke="#33302b" strokeWidth="1" />
          <line x1="12" y1="130" x2="368" y2="130" stroke="#3f3b35" strokeWidth="1" />

          {/* Area fill showing brief request spike then returning to 0 stored */}
          <path
            d="M12 130 C54 130, 74 102, 106 102 C136 102, 148 122, 180 116 C214 109, 232 68, 266 68 C298 68, 316 128, 368 128 L368 130 Z"
            fill="url(#lingoAreaGrad)"
          />

          {/* Smooth line curve */}
          <path
            d="M12 130 C54 130, 74 102, 106 102 C136 102, 148 122, 180 116 C214 109, 232 68, 266 68 C298 68, 316 128, 368 128"
            stroke="#818cf8"
            strokeWidth="2.25"
            strokeLinecap="round"
          />

          <circle cx="266" cy="68" r="4" fill="#4f46e5" stroke="#c7d2fe" strokeWidth="1.5" />
          <circle cx="368" cy="128" r="3.5" fill="#5db872" />
        </svg>

        <div className="mt-1 flex items-center justify-between px-3 text-xs text-[#a09d96]">
          <span>Tap -&gt; Rewrite</span>
          <span className="text-[#5db872]">0 bytes retained</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#2b2925] pt-4">
        <div>
          <h3 className="text-base font-medium text-[#faf9f5]">
            Zero message storage
          </h3>
          <p className="mt-0.5 text-sm text-[#a09d96]">
            Requests pass statelessly through the backend; only local word counts stay on your phone.
          </p>
        </div>
      </div>
    </div>
  );
}
