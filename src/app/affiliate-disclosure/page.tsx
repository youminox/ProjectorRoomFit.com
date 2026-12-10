import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-stone">
      <h1>Amazon Affiliate Disclosure</h1>
      <p>
        <strong>{SITE_DOMAIN}</strong> (operated by <strong>{LEGAL_OWNER.name}</strong>, {LEGAL_OWNER.location}) is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
      </p>
      <p>
        <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
      </p>
      <h2>How Affiliate Links Work on This Site</h2>
      <ul>
        <li>
          United States links (<code>amazon.com</code>) use tracking ID <code>{AMAZON_TAG_US}</code>.
        </li>
        <li>
          Spain links (<code>amazon.es</code>) use tracking ID <code>{AMAZON_TAG_ES}</code>.
        </li>
        <li>
          Clicking an affiliate link never increases your price on Amazon. Our throw-ratio calculator and room-fit recommendations are designed first to help you rule out incompatible projectors before you spend money.
        </li>
      </ul>
      <p>
        Questions? Contact <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
