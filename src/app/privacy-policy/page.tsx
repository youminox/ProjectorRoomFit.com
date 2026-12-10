import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-stone">
      <h1>Privacy Policy</h1>
      <p>
        This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
        <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}, contact:{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), collects, uses, and protects your information.
      </p>
      <h2>1. Information We Collect</h2>
      <ul>
        <li>
          <strong>Calculator Inputs:</strong> Measurements you enter into our Throw Ratio Calculator (distance, wall width, projector model) run locally in your browser and are not sold to third parties.
        </li>
        <li>
          <strong>Online Chat Assistant:</strong> When you use our Room-Fit Chat widget, your session identifier, page URL, and chat messages are stored securely in our Supabase database solely to answer your projector-fit questions and improve technical support.
        </li>
        <li>
          <strong>Analytics &amp; Advertising:</strong> We may use Google AdSense Auto Ads and standard server logs. Google and its partners may use cookies to serve relevant ads based on your prior visits.
        </li>
      </ul>
      <h2>2. Affiliate Links &amp; Cookies</h2>
      <p>
        {SITE_DOMAIN} participates in the Amazon Services LLC Associates Program and Amazon EU Associates Programme. Clicking an Amazon link sets a standard referral cookie used by Amazon to attribute qualifying purchases.
      </p>
      <h2>3. Your Rights &amp; Contact</h2>
      <p>
        To request deletion of chat logs or inquire about privacy practices, email{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
