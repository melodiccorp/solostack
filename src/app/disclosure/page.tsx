import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/affiliates";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `Transparency and affiliate link disclosure for ${SITE_CONFIG.name}.`,
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold text-slate-900">Affiliate Disclosure</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
        <p>
          {SITE_CONFIG.name} is an independent, reader-supported software directory for
          solopreneurs, indie hackers, and digital creators.
        </p>
        <p>
          Some of the outbound links on this website are affiliate links. This means that if you
          click on a link and sign up for a paid plan, we may earn a commission at{" "}
          <strong>no additional cost to you</strong>.
        </p>
        <p>
          Our recommendations, pros, cons, and stack cost calculations are based on product
          fit, pricing transparency, and real creator workflows. Paid or sponsored listings are
          clearly marked with a &ldquo;Featured&rdquo; badge.
        </p>
        <p>
          If you have any questions about our listings or partnerships, please contact{" "}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline hover:text-slate-900">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
