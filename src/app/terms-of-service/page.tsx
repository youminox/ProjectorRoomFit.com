import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-stone">
      <h1>Terms of Service</h1>
      <p>
        By accessing <strong>{SITE_DOMAIN}</strong>, operated by{" "}
        <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, {LEGAL_OWNER.email}), you agree to these Terms of Service.
      </p>
      <h2>1. Informational &amp; Calculation Purposes</h2>
      <p>
        Our throw-ratio calculator, wall-width checks, and buying guides are provided for educational and planning purposes. Always confirm final lens-to-wall tolerances, lens shift, and mounting clearances with the manufacturer&apos;s official manual before drilling walls or ceilings.
      </p>
      <h2>2. Third-Party Links &amp; Pricing</h2>
      <p>
        Product availability, specifications, and pricing on Amazon.com and Amazon.es change frequently. {SITE_DOMAIN} is not responsible for third-party merchant fulfillment, shipping, or warranty claims.
      </p>
      <h2>3. Intellectual Property</h2>
      <p>
        All original guides, calculator code, and comparison tables on {SITE_DOMAIN} are the property of {LEGAL_OWNER.name} and may not be scraped or republished without written permission.
      </p>
    </div>
  );
}
