import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Best Projectors, Screens & Mounts by Room Fit",
  description:
    "Browse 1,500+ transactional buyer's guides and side-by-side projector comparisons organized by throw distance, room brightness, screen type, and mount.",
  alternates: { canonical: `${SITE_URL}/gear/` },
};

export default async function GearHubPage({
  searchParams,
}: {
  searchParams: Promise<{ cluster?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const activeCluster = sp.cluster || "all";
  const pageNum = Math.max(1, Number(sp.page || "1") || 1);
  const perPage = 24;

  const all = getArticlesByType("transactional");
  const filtered =
    activeCluster === "all"
      ? all
      : all.filter((a) => a.cluster === activeCluster);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((pageNum - 1) * perPage, pageNum * perPage);
  const clusterInfo = activeCluster !== "all" ? getClusterById(activeCluster) : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#e5dfd3] pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
          Transactional Buyer&apos;s Guides
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          {clusterInfo ? clusterInfo.name : "Best Projectors, Screens & Mounts"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4f4a44]">
          {clusterInfo
            ? clusterInfo.description
            : "Every comparison includes throw-ratio verification, room-fit pros and cons, and verified Amazon hardware."}
        </p>
      </div>

      {/* Cluster Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/gear"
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
            href={`/gear?cluster=${c.id}`}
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

      {/* Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="group overflow-hidden rounded-2xl border border-[#e3dccf] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {art.imagePath && (
              <div className="aspect-video w-full overflow-hidden bg-[#ece6da]">
                <img
                  src={art.imagePath}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 1024}
                  height={art.imageHeight || 576}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
                {getClusterById(art.cluster)?.shortName || art.cluster}
              </span>
              <h2 className="mt-1.5 font-display text-lg font-bold text-[#171a1c] group-hover:text-[#b45309]">
                {art.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-[#4f4a44]">
                {art.metaDescription}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3 text-xs font-semibold">
          {pageNum > 1 && (
            <Link
              href={`/gear?cluster=${activeCluster}&page=${pageNum - 1}`}
              className="rounded-lg border border-[#d6cfc2] bg-white px-4 py-2"
            >
              ← Previous
            </Link>
          )}
          <span className="text-[#57534e]">
            Page {pageNum} of {totalPages}
          </span>
          {pageNum < totalPages && (
            <Link
              href={`/gear?cluster=${activeCluster}&page=${pageNum + 1}`}
              className="rounded-lg border border-[#d6cfc2] bg-white px-4 py-2"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
