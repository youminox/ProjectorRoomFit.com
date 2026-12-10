import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2dbd0] bg-[#14171a] text-[#e7e2d8]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#f5b747] text-xs font-extrabold text-[#14171a]">
                PRF
              </span>
              {SITE_DOMAIN}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#a8a298]">
              Throw-ratio math, wall-width verification, and room-fit projector & screen buying guides so you never buy an incompatible setup.
            </p>
            <p className="mt-3 text-xs text-[#8f897e]">
              Operated by {LEGAL_OWNER.name} ({LEGAL_OWNER.location})
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
              Tools & Guides
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#c7c1b6]">
              <li>
                <Link href="/calculator" className="hover:text-white">
                  Projector Throw Ratio Calculator
                </Link>
              </li>
              <li>
                <Link href="/gear" className="hover:text-white">
                  Projector & Screen Reviews
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white">
                  Room Measurement Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
              Top Room Clusters
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#c7c1b6]">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/gear?cluster=${c.id}`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#f5b747]">
              Legal & Disclosures
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#c7c1b6]">
              <li>
                <Link href="/affiliate-disclosure" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#262b30] pt-6 text-xs text-[#8f897e] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
