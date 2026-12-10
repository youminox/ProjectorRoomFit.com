import type { Metadata } from "next";
import ProjectorFitCalculator from "@/components/ProjectorFitCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projector Throw Ratio & Room Fit Calculator",
  description:
    "Calculate exact screen size from lens-to-wall distance, check wall width clearance, and find compatible short-throw, UST, or standard projectors.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
          Interactive Room-Fit Tool
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          Projector Throw Ratio &amp; Screen Size Calculator
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4f4a44]">
          Test any projector model against your exact lens-to-wall distance and wall dimensions before ordering.
        </p>
      </div>

      <ProjectorFitCalculator />
      <AmazonProductCard heading="Recommended Projectors & Screens" />
    </div>
  );
}
