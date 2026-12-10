import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projector Room Measurement & Throw Ratio Guides",
  description:
    "Step-by-step educational guides on measuring lens-to-wall distance, calculating throw ratios, avoiding keystone loss, and mounting projectors cleanly.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default async function GuidesHubPage({
  searchParams,
}: {
  searchParams: Promise<{ cluster?: string }>;
}) {
  const sp = await searchParams;
  const activeCluster = sp.cluster || "all";
  const all = getArticlesByType("informational");
  const filtered =
    activeCluster === "all"
      ? all
      : all.filter((a) => a.cluster === activeCluster);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#e5dfd3] pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#14532d]">
          Educational Room-Fit Library
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          Room Measurement &amp; Throw Ratio Guides
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4f4a44]">
          Fast-loading, distraction-free technical guides covering throw math, ceiling drop heights, screen gain, and ambient light control.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/guides"
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
            activeCluster === "all"
              ? "bg-[#171a1c] text-white"
              : "border border-[#d6cfc2] bg-white text-[#3f4448]"
          }`}
        >
          All ({all.length})
        </Link>
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/guides?cluster=${c.id}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              activeCluster === c.id
                ? "bg-[#171a1c] text-white"
                : "border border-[#d6cfc2] bg-white text-[#3f4448]"
            }`}
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="rounded-2xl border border-[#e3dccf] bg-white p-5 transition hover:border-[#171a1c]"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#14532d]">
              {getClusterById(art.cluster)?.shortName || art.cluster}
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-[#171a1c]">
              {art.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-xs text-[#4f4a44]">
              {art.metaDescription}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
