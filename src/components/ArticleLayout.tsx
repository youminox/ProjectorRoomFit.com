import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { buildAmazonSearchUrl } from "@/lib/amazon";
import { type ArticleData } from "@/lib/articles";
import { getClusterById, SITE_URL } from "@/lib/site";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleData[];
}

export default function ArticleLayout({
  article,
  relatedArticles,
}: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasImage = isTransactional && Boolean(article.imagePath);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
    author: {
      "@type": "Organization",
      name: "ProjectorRoomFit Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "ProjectorRoomFit.com",
      url: SITE_URL,
    },
    ...(hasImage && article.imagePath
      ? { image: `${SITE_URL}${article.imagePath}` }
      : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster?.shortName || "Guides",
        item: `${SITE_URL}/${isTransactional ? "gear" : "guides"}?cluster=${article.cluster}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${SITE_URL}/${article.slug}/`,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#6b655c]">
        <Link href="/" className="hover:text-[#171a1c]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/${isTransactional ? "gear" : "guides"}?cluster=${article.cluster}`}
          className="hover:text-[#171a1c]"
        >
          {cluster?.shortName || article.cluster}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#171a1c] line-clamp-1">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[#e5dfd3] pb-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span
            className={`rounded-full px-3 py-1 font-bold uppercase tracking-wider ${
              isTransactional
                ? "bg-[#fef3c7] text-[#92400e]"
                : "bg-[#e7efe9] text-[#14532d]"
            }`}
          >
            {isTransactional ? "Buyer's Guide & Comparison" : "Room Measurement Guide"}
          </span>
          <span className="text-[#6b655c]">
            Updated {article.updatedAt} • {Math.max(4, Math.round(article.wordCount / 220))} min read
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#171a1c] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4f4a44]">
          {article.metaDescription}
        </p>
      </header>

      {/* Direct Answer Box (Featured Snippet / AI Overview optimization for informational) */}
      {article.directAnswer && (
        <div className="mt-6 rounded-2xl border-l-4 border-[#171a1c] bg-white p-5 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
            Quick Answer
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#171a1c]">
            {article.directAnswer}
          </p>
        </div>
      )}

      {/* Transactional Image ONLY when type === "transactional" and imagePath exists */}
      {hasImage && article.imagePath && (
        <figure className="my-6 overflow-hidden rounded-2xl border border-[#e3dccf] bg-white shadow-sm">
          <img
            src={article.imagePath}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 1024}
            height={article.imageHeight || 576}
            className="h-auto w-full object-cover"
          />
        </figure>
      )}

      {/* Transactional Above-the-Fold Quick Comparison Table */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="my-7 rounded-2xl border border-[#e3dccf] bg-white p-5 shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#171a1c]">
            Quick Room-Fit Comparison
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e5dfd3] bg-[#171a1c] text-white">
                  <th className="px-3 py-2.5">Model</th>
                  <th className="px-3 py-2.5">Throw Ratio</th>
                  <th className="px-3 py-2.5">Brightness</th>
                  <th className="px-3 py-2.5">Best For</th>
                  <th className="px-3 py-2.5">Price</th>
                </tr>
              </thead>
              <tbody>
                {article.products.map((p, idx) => (
                  <tr key={idx} className="border-b border-[#f0ebe1] last:border-none">
                    <td className="px-3 py-2.5 font-bold text-[#171a1c]">{p.name}</td>
                    <td className="px-3 py-2.5 font-mono">{p.throwRatio}</td>
                    <td className="px-3 py-2.5">{p.lumens}</td>
                    <td className="px-3 py-2.5 text-[#4f4a44]">{p.bestFor}</td>
                    <td className="px-3 py-2.5">
                      <a
                        href={buildAmazonSearchUrl(p.amazonQueryUS, "US")}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="inline-block rounded-md bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-[#171a1c] hover:bg-[#d97706] hover:text-white"
                      >
                        Amazon →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Main Prose Sections */}
      <div className="prose prose-stone mt-8 max-w-none prose-headings:font-display prose-headings:text-[#171a1c] prose-p:leading-relaxed prose-p:text-[#333638]">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="mb-8">
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul>
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {sec.table.headers.map((h, hIdx) => (
                        <th key={hIdx}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Detailed Transactional Product Cards */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="my-10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Detailed Model Breakdown &amp; Room-Fit Notes
          </h2>
          {article.products.map((p, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#e3dccf] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-md bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e]">
                    {p.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#171a1c]">
                    {idx + 1}. {p.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#57534e]">
                    Throw Ratio: {p.throwRatio} • {p.lumens} • {p.resolution} • Best for: {p.bestFor}
                  </p>
                </div>
                <a
                  href={buildAmazonSearchUrl(p.amazonQueryUS, "US")}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="rounded-xl bg-[#f59e0b] px-4 py-2.5 text-xs font-bold text-[#171a1c] transition hover:bg-[#d97706] hover:text-white"
                >
                  Check Price on Amazon →
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#333638]">{p.summary}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#f2f8f4] p-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#166534]">
                    Pros
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-[#1f2937]">
                    {p.pros.map((pro, i) => (
                      <li key={i}>+ {pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-[#fdf3f2] p-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                    Cons
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-[#1f2937]">
                    {p.cons.map((con, i) => (
                      <li key={i}>− {con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Buying Guide section for transactional */}
      {article.buyingGuide && (
        <section className="my-8 rounded-2xl border border-[#e3dccf] bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            {article.buyingGuide.heading}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#333638]">
            {article.buyingGuide.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Mandatory Amazon Affiliate Card on ALL pages */}
      <AmazonProductCard
        clusterId={article.cluster}
        customQueryUS={article.amazonProductFocus}
        customQueryES={article.amazonProductFocus}
      />

      {/* Calculator CTA */}
      <div className="my-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#171a1c] p-6 text-white">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#f5b747]">
            Verify Before You Buy
          </div>
          <h3 className="mt-1 font-display text-xl font-bold">
            Test Your Exact Wall Width &amp; Throw Distance
          </h3>
          <p className="mt-1 text-xs text-[#c7c1b6]">
            Plug your room measurements into our Throw Ratio Calculator to rule out incompatible models.
          </p>
        </div>
        <Link
          href="/#calculator"
          className="rounded-xl bg-[#f5b747] px-5 py-3 text-xs font-bold text-[#171a1c] hover:bg-[#e5a332]"
        >
          Open Calculator →
        </Link>
      </div>

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="my-10">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#e3dccf] bg-white p-5"
              >
                <h3 className="text-sm font-bold text-[#171a1c]">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4f4a44]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Semantic Cluster Interlinking */}
      {relatedArticles.length > 0 && (
        <section className="my-10 border-t border-[#e5dfd3] pt-8">
          <h2 className="font-display text-xl font-bold text-[#171a1c]">
            Related Room-Fit Guides &amp; Comparisons
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-xl border border-[#e3dccf] bg-white p-4 transition hover:border-[#171a1c]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
                  {rel.type === "transactional" ? "Buyer's Guide" : "How-To Guide"}
                </span>
                <div className="mt-1 text-sm font-bold text-[#171a1c]">{rel.title}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
