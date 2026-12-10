import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_DOMAIN} for throw-ratio questions, corrections, or business inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-stone">
      <h1>Contact {SITE_DOMAIN}</h1>
      <p>
        Have a tricky room layout, sloped ceiling, or projector model you would like added to our Throw Ratio Calculator? Reach out directly:
      </p>
      <ul>
        <li><strong>Owner:</strong> {LEGAL_OWNER.name}</li>
        <li><strong>Location:</strong> {LEGAL_OWNER.location}</li>
        <li><strong>Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
      </ul>
      <p>
        You can also use the <strong>Room-Fit Chat</strong> button in the bottom-right corner for instant throw-distance math.
      </p>
    </div>
  );
}
