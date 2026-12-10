"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonSearchUrl,
  buildAmazonUrl,
  detectUserAmazonRegion,
  getCatalogByCluster,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonProductCardProps {
  clusterId?: string;
  customQueryUS?: string;
  customQueryES?: string;
  heading?: string;
  products?: AmazonProductRecommendation[];
}

export default function AmazonProductCard({
  clusterId = "short-throw-small-room",
  customQueryUS,
  customQueryES,
  heading = "Compatible Equipment on Amazon",
  products,
}: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const items = products && products.length > 0 ? products : getCatalogByCluster(clusterId);
  const storeDomain = region === "ES" ? "amazon.es" : "amazon.com";

  return (
    <section className="my-8 rounded-2xl border border-[#e3dccf] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ebe1] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
            Verified Room-Fit Hardware
          </span>
          <h3 className="font-display text-lg font-bold text-[#171a1c] sm:text-xl">
            {heading}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-[#f4f0e8] p-1 text-xs">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-3 py-1 font-semibold transition ${
              region === "US"
                ? "bg-[#171a1c] text-white"
                : "text-[#57534e] hover:text-[#171a1c]"
            }`}
          >
            Amazon US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-3 py-1 font-semibold transition ${
              region === "ES"
                ? "bg-[#171a1c] text-white"
                : "text-[#57534e] hover:text-[#171a1c]"
            }`}
          >
            Amazon ES
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const href = buildAmazonUrl(item, region);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#ece6da] bg-[#fcfbf8] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-[#fef3c7] px-2 py-0.5 text-[11px] font-semibold text-[#92400e]">
                    {item.badge}
                  </span>
                  {item.throwRatio && (
                    <span className="text-[11px] font-mono text-[#57534e]">
                      TR {item.throwRatio}
                    </span>
                  )}
                </div>
                <h4 className="mt-2.5 text-sm font-bold leading-snug text-[#171a1c]">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs text-[#646058]">{item.subtitle}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#3f4448]">
                  {item.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d97706]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#f59e0b] px-4 py-2.5 text-xs font-bold text-[#171a1c] transition hover:bg-[#d97706] hover:text-white"
              >
                {item.ctaLabel} ({storeDomain}) →
              </a>
            </div>
          );
        })}
      </div>

      {customQueryUS && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f7f4ed] px-4 py-3 text-xs">
          <span className="font-medium text-[#3f4448]">
            Looking specifically for: <strong>{customQueryUS}</strong>?
          </span>
          <a
            href={buildAmazonSearchUrl(
              region === "ES" && customQueryES ? customQueryES : customQueryUS,
              region
            )}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="font-bold text-[#b45309] underline hover:text-[#171a1c]"
          >
            Compare live prices on {storeDomain} →
          </a>
        </div>
      )}

      <p className="mt-3 text-[11px] text-[#78716c]">
        Affiliate disclosure: ProjectorRoomFit.com may earn a commission from qualifying Amazon purchases at no extra cost to you.
      </p>
    </section>
  );
}
