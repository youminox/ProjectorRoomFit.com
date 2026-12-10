import type { Metadata } from "next";
import Link from "next/link";
import ProjectorFitCalculator from "@/components/ProjectorFitCalculator";
import ScrollStory from "@/components/home/ScrollStory";
import DayNightSlider from "@/components/home/DayNightSlider";
import MomentsCarousel from "@/components/home/MomentsCarousel";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getArticlesByType } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ProjectorRoomFit.com — Can I Get a 100-Inch Screen From 9 Feet Away?",
  description:
    "Enter your lens-to-wall distance, wall width, and projector model to calculate exact screen diagonal and rule out incompatible projectors before buying.",
  alternates: { canonical: `${SITE_URL}/` },
};

const HOME_FAQS = [
  {
    q: "Can I get a 100-inch screen from 9 feet away?",
    a: "Yes—if your projector's throw ratio is 1.24:1 or lower. A 100-inch 16:9 image is 87.2 inches wide, so at 9 feet (108 inches) lens-to-wall, 108 ÷ 87.2 = 1.24:1. Models like the BenQ HT3560 (1.15–1.50:1), XGIMI Horizon Ultra (1.20–1.50:1), and BenQ TK700STi (0.90–1.08:1) easily hit 100 inches at 9 feet.",
  },
  {
    q: "How do I measure throw distance accurately?",
    a: "Measure from the front glass of the projector lens to the surface of the screen or wall. Always subtract 12 to 18 inches from your total room length to account for the projector chassis depth and rear HDMI/power cable clearance.",
  },
  {
    q: "How wide is a 100-inch 16:9 projector screen?",
    a: "A 100-inch diagonal 16:9 screen has an active viewing area of 87.2 inches wide by 49.0 inches tall. Add 2 to 4 inches on each side if you are mounting a fixed-frame screen with a velvet bezel.",
  },
];

export default function HomePage() {
  const transactional = getArticlesByType("transactional").slice(0, 6);
  const informational = getArticlesByType("informational").slice(0, 6);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero + Calculator Above the Fold */}
      <section className="border-b border-[#e5dfd3] bg-gradient-to-b from-[#f4efe4] to-[#faf8f4] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-[#d6cfc2] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#92400e]">
              {SITE_DOMAIN} • Zero-Guesswork Room Fit
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#171a1c] sm:text-5xl">
              Can I Get a 100-Inch Screen From 9 Feet Away?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4f4a44] sm:text-lg">
              Enter your lens-to-wall distance, available wall width, and projector model. We calculate your exact image size using real throw ratios—helping you rule out incompatible gear before spending a dollar.
            </p>
          </div>

          <div className="mt-8">
            <ProjectorFitCalculator />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 4-Step Room Measurement Walkthrough */}
        <ScrollStory />

        {/* Dark Basement vs Bright Living Room Slider */}
        <DayNightSlider />

        {/* Featured Transactional Articles WITH Photos */}
        <section className="reveal-up py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Tested Buyer&apos;s Guides
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
                Best Projectors, Screens &amp; Mounts by Room Fit
              </h2>
            </div>
            <Link
              href="/gear"
              className="text-xs font-bold text-[#171a1c] underline hover:text-[#b45309]"
            >
              View all gear comparisons →
            </Link>
          </div>

          {transactional.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.map((art) => (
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
                      Buyer&apos;s Guide
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#171a1c] group-hover:text-[#b45309]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4f4a44]">
                      {art.metaDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#e3dccf] bg-white p-6 text-sm text-[#57534e]">
              Buyer&apos;s guides are loading. Visit <Link href="/gear" className="underline font-bold">Gear &amp; Reviews</Link> to explore all room-fit comparisons.
            </div>
          )}
        </section>

        {/* Room Blueprints Carousel */}
        <MomentsCarousel />

        {/* Featured Informational Guides (No Images) */}
        <section className="reveal-up py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#14532d]">
                Technical Room Math
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
                How to Measure Walls, Throw Ratios &amp; Mount Offsets
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-xs font-bold text-[#171a1c] underline hover:text-[#b45309]"
            >
              All measurement guides →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {informational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-[#e3dccf] bg-white p-5 transition hover:border-[#171a1c]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#14532d]">
                  How-To Guide
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#171a1c]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#4f4a44]">
                  {art.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Cluster Directory */}
        <section className="reveal-up py-10">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Explore All 10 Room-Fit Categories
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/gear?cluster=${c.id}`}
                className="rounded-2xl border border-[#e3dccf] bg-white p-4 transition hover:border-[#171a1c]"
              >
                <div className="font-display text-sm font-bold text-[#171a1c]">
                  {c.shortName}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">
                  {c.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Amazon Hardware Spotlight */}
        <AmazonProductCard heading="Top-Rated Room-Fit Projectors & Screens on Amazon" />

        {/* Home FAQs */}
        <section className="reveal-up pb-16 pt-6">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Common Throw-Distance Questions
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {HOME_FAQS.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#e3dccf] bg-white p-5"
              >
                <h3 className="text-sm font-bold text-[#171a1c]">{f.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4f4a44]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
