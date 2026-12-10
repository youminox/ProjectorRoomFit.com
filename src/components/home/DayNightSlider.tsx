"use client";

import { useState } from "react";

export default function DayNightSlider() {
  const [pos, setPos] = useState(50);

  return (
    <section className="reveal-up rounded-3xl border border-[#e3dccf] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
            Ambient Light vs. Dark Room
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            How Room Lighting Changes Your Screen &amp; Lumen Needs
          </h2>
        </div>
        <span className="text-xs font-medium text-[#57534e]">
          Drag slider to compare room conditions ({pos}%)
        </span>
      </div>

      <div className="relative mt-6 h-64 overflow-hidden rounded-2xl border border-[#2d3236] bg-[#111315] select-none sm:h-72">
        {/* Right side: Bright Living Room */}
        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#2d3748] via-[#4a5568] to-[#718096] p-6 text-white">
          <div className="ml-auto max-w-xs text-right">
            <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
              Bright Living Room (Ambient Light)
            </span>
            <h3 className="mt-2 font-display text-lg font-bold">
              3,000+ ANSI Lumens + ALR / CLR Screen
            </h3>
            <p className="mt-1 text-xs text-slate-200">
              Without an Ambient Light Rejecting screen, daytime windows wash out 100&quot; images. Pair high-lumen lasers with 0.8–1.0 gain ALR screens.
            </p>
          </div>
          <div className="ml-auto text-right font-mono text-xs text-amber-200">
            Recommended: 2,800–4,000 ANSI Lumens
          </div>
        </div>

        {/* Left side: Dark Basement Theater */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-br from-[#090b0d] via-[#14181d] to-[#1f242b] text-white"
          style={{ width: `${pos}%` }}
        >
          <div className="flex h-full w-[600px] max-w-none flex-col justify-between p-6">
            <div className="max-w-xs">
              <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                Dark Basement / Blackout Bedroom
              </span>
              <h3 className="mt-2 font-display text-lg font-bold">
                1,800–2,500 Lumens + 1.1 Gain Matte White
              </h3>
              <p className="mt-1 text-xs text-stone-300">
                Controlled light unlocks deep native contrast, true cinema black levels, and 120&quot;–150&quot; screens without hot-spotting.
              </p>
            </div>
            <div className="font-mono text-xs text-emerald-300">
              Recommended: 1,500–2,500 ANSI Lumens
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#f5b747]"
          style={{ left: `${pos}%` }}
        />
      </div>

      <input
        type="range"
        min={10}
        max={90}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare dark room vs bright room"
        className="mt-4 w-full accent-[#171a1c]"
      />
    </section>
  );
}
