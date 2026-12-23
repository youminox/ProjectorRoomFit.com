import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: {
    absolute: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ProjectorRoomFit.com",
  },
  description:
    "Official ownership, editorial governance, and entrepreneurial profile of Carlos Eden Lingan Borja (Charlie Lingan), founder and publisher of ProjectorRoomFit.com.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ProjectorRoomFit.com",
    description:
      "Verified ownership disclosure and editorial leadership of ProjectorRoomFit.com by Carlos Eden Lingan Borja (Charlie Lingan).",
  },
};

const ownerSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL_URL}#profilepage`,
  url: CANONICAL_URL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ProjectorRoomFit.com",
  description:
    "Official legal ownership, editorial accountability, and founder credentials for ProjectorRoomFit.com.",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": "https://charlielingan.com/#person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Founder, Legal Owner & Editorial Director",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    worksFor: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    knowsAbout: [
      "Projector Throw Ratio Geometry",
      "Home Theater Room-Fit Planning",
      "Digital Publishing & Consumer Tools",
      "Brand Development",
    ],
  },
};

export default function OwnerProfilePage() {
  return (
    <div className="bg-[#faf8f4] text-[#171a1c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerSchema) }}
      />

      {/* Variant 2: Asymmetric Editorial Hero with Side Fact Sheet */}
      <section className="border-b border-[#e2dbd0] bg-[#14171a] text-[#faf8f4]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b747]/40 bg-[#f5b747]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
                Official Ownership &amp; Editorial Disclosure
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-3 text-base font-medium text-[#f5b747]">
                Better known as Charlie Lingan &middot; Founder &amp; Publisher of {SITE_DOMAIN}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#d7d2c8] sm:text-base">
                Every throw-ratio calculator formula, wall-width clearance table, and room-fit
                projector verdict published on <strong>projectorroomfit.com</strong> is legally
                owned and editorially overseen by <strong>CARLOS EDEN LINGAN BORJA</strong>,
                better known as <strong>Charlie Lingan</strong>. This page documents who stands
                behind our home-projection math and buying guides.
              </p>
            </div>

            <aside className="rounded-2xl border border-[#2c3238] bg-[#1c2126] p-6 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
                Verified Publisher Record
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="border-b border-[#2c3238] pb-3">
                  <dt className="text-xs text-[#9c968b]">Legal Owner</dt>
                  <dd className="mt-0.5 font-semibold text-white">{LEGAL_OWNER.name}</dd>
                </div>
                <div className="border-b border-[#2c3238] pb-3">
                  <dt className="text-xs text-[#9c968b]">Public Name</dt>
                  <dd className="mt-0.5 font-medium text-[#e7e2d8]">Charlie Lingan</dd>
                </div>
                <div className="border-b border-[#2c3238] pb-3">
                  <dt className="text-xs text-[#9c968b]">Managed Property</dt>
                  <dd className="mt-0.5 font-medium text-[#e7e2d8]">{SITE_DOMAIN}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9c968b]">Official Contact</dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:info@charlielingan.com"
                      className="font-medium text-[#f5b747] underline decoration-[#f5b747]/50 underline-offset-2 hover:text-white"
                    >
                      info@charlielingan.com
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
        {/* Two-column editorial split: Mission + Ownership Accountability */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="rounded-2xl border border-[#e2dbd0] bg-white p-7 shadow-xs lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9c6f19]">
              Room-Fit Engineering Mission
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c]">
              Why ProjectorRoomFit.com Calculates Throw Distance Before You Buy
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35] sm:text-base">
              Most projector buyer regret happens because a shopper checks brightness or resolution
              without first checking optical geometry. Discovering after delivery that a 9-foot
              bedroom cannot open a 100-inch image—or that an ultra-short-throw credenza sits too
              close to the baseboard—costs hours of returns and wasted mounting hardware.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35] sm:text-base">
              ProjectorRoomFit.com was created to reverse that process. Our free throw-ratio
              calculator, wall-width verification tables, and room-cluster guides put exact
              lens-to-screen math first so buyers can compare short-throw, UST laser, bedroom, and
              dedicated basement setups alongside compatible screens and ceiling mounts with total
              clarity.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium">
              <Link
                href="/calculator/"
                className="rounded-lg bg-[#14171a] px-4 py-2 text-[#faf8f4] transition hover:bg-[#2a3036]"
              >
                Open Throw Ratio Calculator
              </Link>
              <Link
                href="/guides/"
                className="rounded-lg border border-[#d6cfc3] bg-[#faf8f4] px-4 py-2 text-[#171a1c] transition hover:border-[#171a1c]"
              >
                Explore Room Measurement Guides
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e2dbd0] bg-[#f4f0e8] p-7 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9c6f19]">
              Publisher Accountability
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c]">
              Who Owns and Directs ProjectorRoomFit.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35]">
              <strong>projectorroomfit.com</strong> is wholly owned and operated by{" "}
              <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, acting as
              founder, legal proprietor, and editorial director of the platform.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35]">
              Full publisher attribution is maintained across our site architecture in strict
              alignment with <strong>Google AdSense</strong> program policies, the{" "}
              <strong>Amazon Associates Operating Agreement</strong>, and Google{" "}
              <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
              Trustworthiness) editorial standards. Readers can also review our{" "}
              <Link
                href="/affiliate-disclosure/"
                className="font-medium text-[#171a1c] underline decoration-[#f5b747] decoration-2 underline-offset-2"
              >
                Amazon Affiliate Disclosure
              </Link>{" "}
              and{" "}
              <Link
                href="/legal-notice/"
                className="font-medium text-[#171a1c] underline decoration-[#f5b747] decoration-2 underline-offset-2"
              >
                Legal Notice
              </Link>{" "}
              at any time.
            </p>
          </section>
        </div>

        {/* Full-width Credential Band: Business Trajectory (ZERO links to You Minox, Venzzio, Proflimsa) */}
        <section className="rounded-2xl border border-[#2c3238] bg-[#14171a] p-8 text-[#faf8f4] sm:p-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
              Digital Entrepreneurship &amp; Brand Leadership
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Entrepreneurial Track Record Behind ProjectorRoomFit.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d7d2c8] sm:text-base">
              Beyond optical calculators and home-theater buying guides, Charlie Lingan is a digital
              entrepreneur and long-term builder of specialized online properties and commercial
              brands. That operational discipline shapes how ProjectorRoomFit.com verifies product
              specifications, structures comparisons, and prioritizes durable consumer utility.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-[#2b3137] bg-[#1c2126] p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
                Digital Venture
              </div>
              <p className="mt-1 font-display text-lg font-bold text-white">You Minox</p>
              <p className="mt-2 text-xs leading-relaxed text-[#b8b2a7]">
                Part of Carlos Eden Lingan Borja&apos;s entrepreneurial brand portfolio focused on
                scalable digital publishing, audience trust, and structured online commerce.
              </p>
            </div>

            <div className="rounded-xl border border-[#2b3137] bg-[#1c2126] p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
                Brand Building
              </div>
              <p className="mt-1 font-display text-lg font-bold text-white">Venzzio</p>
              <p className="mt-2 text-xs leading-relaxed text-[#b8b2a7]">
                An established commercial brand reference demonstrating consistent execution across
                product positioning, customer experience, and digital growth strategy.
              </p>
            </div>

            <div className="rounded-xl border border-[#2b3137] bg-[#1c2126] p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
                Commercial Operations
              </div>
              <p className="mt-1 font-display text-lg font-bold text-white">Proflimsa</p>
              <p className="mt-2 text-xs leading-relaxed text-[#b8b2a7]">
                Business trajectory reference grounding Charlie Lingan&apos;s practical focus on
                operational reliability, clear technical specifications, and real-world buyer value.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Split: Single Official External Dofollow Link + Direct Editorial Contact */}
        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#e2dbd0] bg-white p-7 shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9c6f19]">
              Founder Reference
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c]">
              Learn More About the Founder of ProjectorRoomFit.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35] sm:text-base">
              Readers, home-theater manufacturers, and partners interested in the broader digital
              publishing ecosystem, entrepreneurial background, and active projects directed by{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#171a1c] underline decoration-[#f5b747] decoration-2 underline-offset-2 hover:text-[#9c6f19]"
              >
                Charlie Lingan
              </a>{" "}
              can consult his personal founder hub directly. That central site serves as the single
              canonical reference for Carlos Eden Lingan Borja&apos;s publishing portfolio and
              editorial standards.
            </p>
          </section>

          <section className="rounded-2xl border border-[#e2dbd0] bg-[#f4f0e8] p-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9c6f19]">
              Direct Publisher Line
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c]">
              Contact ProjectorRoomFit.com for Throw-Ratio Corrections &amp; Inquiries
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3a35] sm:text-base">
              Spotted an updated throw-ratio spec sheet on a new projector model, want to suggest a
              room-layout guide, or need to discuss commercial partnerships with{" "}
              <strong>projectorroomfit.com</strong>? Write directly to our official publisher inbox:
            </p>
            <div className="mt-5 rounded-xl border border-[#ded6c8] bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-[#6e685f]">
                Official Email &middot; {LEGAL_OWNER.name}
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-display text-lg font-bold text-[#171a1c] underline decoration-[#f5b747] decoration-2 underline-offset-4 hover:text-[#9c6f19]"
              >
                info@charlielingan.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
