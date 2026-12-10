import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and imprint for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-stone">
      <h1>Legal Notice</h1>
      <p>
        In compliance with applicable digital transparency standards, we disclose the ownership of <strong>{SITE_DOMAIN}</strong>:
      </p>
      <ul>
        <li><strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
        <li><strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}</li>
        <li><strong>Domicile:</strong> {LEGAL_OWNER.location}</li>
        <li><strong>Contact Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
      </ul>
      <h2>Editorial Independence</h2>
      <p>
        All projector throw-ratio calculations, screen sizing charts, and room-fit verdicts on {SITE_DOMAIN} are produced independently to help shoppers avoid incompatible home theater purchases.
      </p>
    </div>
  );
}
