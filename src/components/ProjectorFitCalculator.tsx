"use client";

import { useMemo, useState } from "react";
import { PROJECTOR_MODELS, type ProjectorModel } from "@/data/projectors";
import { buildAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";

type UnitMode = "imperial" | "metric";
type AspectRatioKey = "16:9" | "16:10" | "2.35:1";

const ASPECT_RATIOS: Record<AspectRatioKey, { w: number; h: number; label: string }> = {
  "16:9": { w: 16, h: 9, label: "16:9 (4K / 1080p Widescreen)" },
  "16:10": { w: 16, h: 10, label: "16:10 (WUXGA / Office)" },
  "2.35:1": { w: 2.35, h: 1, label: "2.35:1 (Cinemascope)" },
};

export default function ProjectorFitCalculator() {
  const [unit, setUnit] = useState<UnitMode>("imperial");
  const [distanceInput, setDistanceInput] = useState<number>(9); // 9 ft default -> "100-inch screen from 9 feet away?"
  const [wallWidthInput, setWallWidthInput] = useState<number>(110); // inches
  const [wallHeightInput, setWallHeightInput] = useState<number>(84); // inches
  const [targetDiagonal, setTargetDiagonal] = useState<number>(100);
  const [aspect, setAspect] = useState<AspectRatioKey>("16:9");
  const [selectedModelId, setSelectedModelId] = useState<string>("benq-ht3560");
  const [customThrowMin, setCustomThrowMin] = useState<number>(1.2);
  const [customThrowMax, setCustomThrowMax] = useState<number>(1.5);

  const isCustom = selectedModelId === "custom";
  const selectedModel: ProjectorModel | undefined = useMemo(
    () => PROJECTOR_MODELS.find((m) => m.id === selectedModelId),
    [selectedModelId]
  );

  const throwMin = isCustom
    ? Math.max(0.1, customThrowMin)
    : selectedModel?.throwRatioMin ?? 1.2;
  const throwMax = isCustom
    ? Math.max(throwMin, customThrowMax)
    : selectedModel?.throwRatioMax ?? 1.2;

  const calc = useMemo(() => {
    // Convert inputs to inches
    const distanceIn = unit === "imperial" ? distanceInput * 12 : distanceInput * 39.3701;
    const wallWidthIn = unit === "imperial" ? wallWidthInput : wallWidthInput * 0.393701;
    const wallHeightIn = unit === "imperial" ? wallHeightInput : wallHeightInput * 0.393701;

    const ar = ASPECT_RATIOS[aspect];
    const diagFactor = Math.sqrt(ar.w * ar.w + ar.h * ar.h) / ar.w; // diagonal = width * diagFactor

    // Throw ratio = Distance / Image Width => Image Width = Distance / Throw Ratio
    const maxImageWidthIn = distanceIn / throwMin;
    const minImageWidthIn = distanceIn / throwMax;

    const maxDiagonalIn = maxImageWidthIn * diagFactor;
    const minDiagonalIn = minImageWidthIn * diagFactor;

    const maxImageHeightIn = maxImageWidthIn * (ar.h / ar.w);
    const minImageHeightIn = minImageWidthIn * (ar.h / ar.w);

    // Target screen dimensions
    const targetWidthIn = targetDiagonal / diagFactor;
    const targetHeightIn = targetWidthIn * (ar.h / ar.w);

    const wallFitsTarget = targetWidthIn <= wallWidthIn && targetHeightIn <= wallHeightIn;
    const throwHitsTarget =
      targetDiagonal >= minDiagonalIn - 0.5 && targetDiagonal <= maxDiagonalIn + 0.5;
    const overallFits = wallFitsTarget && throwHitsTarget;

    // Required distance for target diagonal
    const reqDistMinIn = targetWidthIn * throwMin;
    const reqDistMaxIn = targetWidthIn * throwMax;

    // Recommended seating (1.2x to 1.6x screen width)
    const seatMinFt = (targetWidthIn * 1.2) / 12;
    const seatMaxFt = (targetWidthIn * 1.6) / 12;

    // Find compatible alternative models if current model doesn't hit target at this distance
    const alternatives = PROJECTOR_MODELS.filter((m) => {
      const mMaxW = distanceIn / m.throwRatioMin;
      const mMinW = distanceIn / m.throwRatioMax;
      const mMaxD = mMaxW * diagFactor;
      const mMinD = mMinW * diagFactor;
      return targetDiagonal >= mMinD - 1 && targetDiagonal <= mMaxD + 1;
    }).slice(0, 3);

    return {
      distanceIn,
      wallWidthIn,
      wallHeightIn,
      minDiagonalIn,
      maxDiagonalIn,
      minImageWidthIn,
      maxImageWidthIn,
      minImageHeightIn,
      maxImageHeightIn,
      targetWidthIn,
      targetHeightIn,
      wallFitsTarget,
      throwHitsTarget,
      overallFits,
      reqDistMinFt: reqDistMinIn / 12,
      reqDistMaxFt: reqDistMaxIn / 12,
      seatMinFt,
      seatMaxFt,
      alternatives,
    };
  }, [unit, distanceInput, wallWidthInput, wallHeightInput, targetDiagonal, aspect, throwMin, throwMax]);

  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";
  const storeLabel = region === "ES" ? "amazon.es" : "amazon.com";

  return (
    <div
      id="calculator"
      className="rounded-3xl border border-[#dfd7c8] bg-white p-5 shadow-xl shadow-black/5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efe9de] pb-5">
        <div>
          <span className="inline-block rounded-full bg-[#fef3c7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#92400e]">
            Live Throw Ratio & Wall-Fit Engine
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Can I Get a {targetDiagonal}-Inch Screen From {distanceInput}{" "}
            {unit === "imperial" ? "Feet" : "Meters"} Away?
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#f3eee4] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              if (unit === "metric") {
                setDistanceInput(Number((distanceInput * 3.28084).toFixed(1)));
                setWallWidthInput(Math.round(wallWidthInput * 0.393701));
                setWallHeightInput(Math.round(wallHeightInput * 0.393701));
                setUnit("imperial");
              }
            }}
            className={`rounded-full px-3.5 py-1.5 transition ${
              unit === "imperial" ? "bg-[#171a1c] text-white" : "text-[#57534e]"
            }`}
          >
            Feet / Inches
          </button>
          <button
            type="button"
            onClick={() => {
              if (unit === "imperial") {
                setDistanceInput(Number((distanceInput * 0.3048).toFixed(2)));
                setWallWidthInput(Math.round(wallWidthInput * 2.54));
                setWallHeightInput(Math.round(wallHeightInput * 2.54));
                setUnit("metric");
              }
            }}
            className={`rounded-full px-3.5 py-1.5 transition ${
              unit === "metric" ? "bg-[#171a1c] text-white" : "text-[#57534e]"
            }`}
          >
            Meters / cm
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
              1. Projector Model (or Custom Throw Ratio)
            </label>
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-medium text-[#171a1c] focus:border-[#171a1c] focus:outline-none"
            >
              <option value="custom">Custom Throw Ratio (Enter Manually)</option>
              {PROJECTOR_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.model} ({m.category} • TR {m.throwRatioMin}
                  {m.throwRatioMax !== m.throwRatioMin ? `–${m.throwRatioMax}` : ""}:1)
                </option>
              ))}
            </select>
          </div>

          {isCustom && (
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#f7f4ed] p-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#57534e]">
                  Min Throw Ratio
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  max="5"
                  value={customThrowMin}
                  onChange={(e) => setCustomThrowMin(Number(e.target.value) || 0.5)}
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#57534e]">
                  Max Throw Ratio
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  max="5"
                  value={customThrowMax}
                  onChange={(e) => setCustomThrowMax(Number(e.target.value) || customThrowMin)}
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-3 py-1.5 text-sm"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
                2. Lens-to-Wall ({unit === "imperial" ? "ft" : "m"})
              </label>
              <input
                type="number"
                step={unit === "imperial" ? "0.5" : "0.1"}
                min="0.3"
                max="40"
                value={distanceInput}
                onChange={(e) => setDistanceInput(Math.max(0.3, Number(e.target.value) || 0.3))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-semibold text-[#171a1c]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
                3. Target Screen (in)
              </label>
              <input
                type="number"
                step="5"
                min="40"
                max="300"
                value={targetDiagonal}
                onChange={(e) => setTargetDiagonal(Math.max(40, Number(e.target.value) || 100))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-semibold text-[#171a1c]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
                Wall Width ({unit === "imperial" ? "in" : "cm"})
              </label>
              <input
                type="number"
                min="30"
                max="600"
                value={wallWidthInput}
                onChange={(e) => setWallWidthInput(Math.max(30, Number(e.target.value) || 30))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-semibold text-[#171a1c]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
                Wall Height ({unit === "imperial" ? "in" : "cm"})
              </label>
              <input
                type="number"
                min="25"
                max="400"
                value={wallHeightInput}
                onChange={(e) => setWallHeightInput(Math.max(25, Number(e.target.value) || 25))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-semibold text-[#171a1c]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#44403c]">
              Aspect Ratio
            </label>
            <select
              value={aspect}
              onChange={(e) => setAspect(e.target.value as AspectRatioKey)}
              className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-[#fcfbf8] px-3.5 py-2.5 text-sm font-medium text-[#171a1c]"
            >
              {Object.entries(ASPECT_RATIOS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Verdict & Visual Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e7e0d4] bg-[#171a1c] p-6 text-[#faf8f4] lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                  overallFitsStatus(calc.overallFits, calc.wallFitsTarget, calc.throwHitsTarget).badgeClass
                }`}
              >
                {overallFitsStatus(calc.overallFits, calc.wallFitsTarget, calc.throwHitsTarget).label}
              </span>
              <span className="text-xs font-mono text-[#b8b1a6]">
                Throw Ratio: {throwMin.toFixed(2)}
                {throwMax !== throwMin ? `–${throwMax.toFixed(2)}` : ""}:1
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#22262a] p-4">
                <div className="text-[11px] uppercase tracking-wider text-[#a8a298]">
                  Achievable Diagonal
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#f5b747]">
                  {Math.round(calc.minDiagonalIn)}&quot;
                  {Math.round(calc.maxDiagonalIn) !== Math.round(calc.minDiagonalIn)
                    ? `–${Math.round(calc.maxDiagonalIn)}"`
                    : ""}
                </div>
                <div className="mt-1 text-[11px] text-[#c7c1b6]">
                  From {distanceInput} {unit === "imperial" ? "ft" : "m"} lens-to-wall
                </div>
              </div>

              <div className="rounded-xl bg-[#22262a] p-4">
                <div className="text-[11px] uppercase tracking-wider text-[#a8a298]">
                  {targetDiagonal}&quot; Screen Size
                </div>
                <div className="mt-1 font-display text-xl font-bold text-white">
                  {calc.targetWidthIn.toFixed(1)}&quot; × {calc.targetHeightIn.toFixed(1)}&quot;
                </div>
                <div className="mt-1 text-[11px] text-[#c7c1b6]">
                  {calc.wallFitsTarget ? "Fits your wall width & height" : "Exceeds available wall space"}
                </div>
              </div>

              <div className="rounded-xl bg-[#22262a] p-4">
                <div className="text-[11px] uppercase tracking-wider text-[#a8a298]">
                  Required Distance
                </div>
                <div className="mt-1 font-display text-xl font-bold text-white">
                  {calc.reqDistMinFt.toFixed(1)}
                  {Math.abs(calc.reqDistMaxFt - calc.reqDistMinFt) > 0.2
                    ? `–${calc.reqDistMaxFt.toFixed(1)}`
                    : ""}{" "}
                  ft
                </div>
                <div className="mt-1 text-[11px] text-[#c7c1b6]">
                  Seat at {calc.seatMinFt.toFixed(1)}–{calc.seatMaxFt.toFixed(1)} ft
                </div>
              </div>
            </div>

            {/* Actionable Explanation */}
            <p className="mt-5 text-sm leading-relaxed text-[#d6d0c5]">
              {calc.overallFits ? (
                <>
                  <strong>Good news:</strong> At{" "}
                  <strong>
                    {distanceInput} {unit === "imperial" ? "ft" : "m"}
                  </strong>
                  , {selectedModel ? selectedModel.model : "this throw ratio"} projects{" "}
                  <strong>
                    {Math.round(calc.minDiagonalIn)}&quot;–{Math.round(calc.maxDiagonalIn)}&quot;
                  </strong>{" "}
                  and your{" "}
                  <strong>
                    {calc.targetWidthIn.toFixed(1)}&quot; × {calc.targetHeightIn.toFixed(1)}&quot;
                  </strong>{" "}
                  screen fits cleanly inside your{" "}
                  {calc.wallWidthIn.toFixed(0)}&quot; × {calc.wallHeightIn.toFixed(0)}&quot; wall.
                </>
              ) : !calc.wallFitsTarget ? (
                <>
                  <strong>Wall constraint warning:</strong> A {targetDiagonal}&quot; {aspect} screen needs{" "}
                  <strong>
                    {calc.targetWidthIn.toFixed(1)}&quot; W × {calc.targetHeightIn.toFixed(1)}&quot; H
                  </strong>
                  , which exceeds your wall ({calc.wallWidthIn.toFixed(0)}&quot; ×{" "}
                  {calc.wallHeightIn.toFixed(0)}&quot;). Drop your target screen size or clear wall obstructions.
                </>
              ) : (
                <>
                  <strong>Throw distance mismatch:</strong> At{" "}
                  <strong>
                    {distanceInput} {unit === "imperial" ? "ft" : "m"}
                  </strong>
                  , {selectedModel ? selectedModel.model : "this lens"} can only project{" "}
                  <strong>
                    {Math.round(calc.minDiagonalIn)}&quot;–{Math.round(calc.maxDiagonalIn)}&quot;
                  </strong>
                  . To hit {targetDiagonal}&quot;, you need{" "}
                  <strong>
                    {calc.reqDistMinFt.toFixed(1)}–{calc.reqDistMaxFt.toFixed(1)} ft
                  </strong>{" "}
                  — or switch to a shorter-throw model below.
                </>
              )}
            </p>
          </div>

          {/* Compatible Recommendations */}
          <div className="mt-6 border-t border-[#2d3236] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#f5b747]">
                {calc.throwHitsTarget && selectedModel
                  ? `Recommended Match: ${selectedModel.model}`
                  : `Projectors That Hit ${targetDiagonal}" From ${distanceInput} ${
                      unit === "imperial" ? "ft" : "m"
                    }:`}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {calc.throwHitsTarget && selectedModel ? (
                <>
                  <a
                    href={buildAmazonSearchUrl(
                      region === "ES" ? selectedModel.amazonQueryES : selectedModel.amazonQueryUS,
                      region
                    )}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="rounded-lg bg-[#f5b747] px-4 py-2 text-xs font-bold text-[#171a1c] transition hover:bg-[#e5a332]"
                  >
                    Check {selectedModel.model} on {storeLabel} →
                  </a>
                  <a
                    href={buildAmazonSearchUrl(`${targetDiagonal} inch projector screen 16:9`, region)}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="rounded-lg border border-[#3d4348] bg-[#22262a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2d3236]"
                  >
                    Shop {targetDiagonal}&quot; Screens on {storeLabel} →
                  </a>
                </>
              ) : calc.alternatives.length > 0 ? (
                calc.alternatives.map((alt) => (
                  <a
                    key={alt.id}
                    href={buildAmazonSearchUrl(
                      region === "ES" ? alt.amazonQueryES : alt.amazonQueryUS,
                      region
                    )}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="rounded-lg bg-[#f5b747] px-3.5 py-2 text-xs font-bold text-[#171a1c] transition hover:bg-[#e5a332]"
                  >
                    {alt.model} (TR {alt.throwRatioMin}:1) →
                  </a>
                ))
              ) : (
                <a
                  href={buildAmazonSearchUrl("ultra short throw 4k laser projector", region)}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="rounded-lg bg-[#f5b747] px-3.5 py-2 text-xs font-bold text-[#171a1c]"
                >
                  Shop Ultra Short Throw Projectors on {storeLabel} →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function overallFitsStatus(overallFits: boolean, wallFits: boolean, throwFits: boolean) {
  if (overallFits) {
    return {
      label: "✓ Room & Wall Fit Confirmed",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
    };
  }
  if (!wallFits) {
    return {
      label: "⚠ Exceeds Wall Width / Height",
      badgeClass: "bg-rose-500/20 text-rose-300 border border-rose-500/40",
    };
  }
  if (!throwFits) {
    return {
      label: "⚠ Throw Distance Mismatch",
      badgeClass: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
    };
  }
  return {
    label: "Check Measurements",
    badgeClass: "bg-stone-500/20 text-stone-200",
  };
}
