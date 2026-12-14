import type { Metadata } from "next";
import { CHECKOUT_LINKS, SITE_CONFIG } from "@/config/affiliates";
import { CheckIcon, ExternalLinkIcon, SparklesIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Submit & Promote Your SaaS Tool",
  description:
    "Get your SaaS product featured in front of solopreneurs, newsletter operators, and indie creators.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
          <SparklesIcon className="h-3.5 w-3.5" />
          For SaaS Founders & Indie Makers
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Get Your Tool in Front of Active Creators
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
          SoloStack connects bootstrapped founders and digital creators with tools they actually
          pay for. Skip the wait and boost your visibility with a featured placement.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {/* Tier 1: Featured Listing */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Featured Listing</h2>
            <p className="mt-1 text-sm text-slate-500">
              One-time fee. Permanent directory listing + priority placement.
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900">$29</span>
              <span className="text-sm text-slate-500">one-time</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                <span>Dedicated SEO review &amp; pros/cons page</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                <span>Gold &ldquo;Featured&rdquo; badge &amp; top-of-grid priority</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                <span>Included in relevant Alternatives pages</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                <span>Published within 24 hours</span>
              </li>
            </ul>
          </div>

          <a
            href={CHECKOUT_LINKS.featuredListing}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <span>Get Featured — $29</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Tier 2: Category Sponsor */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Category Sponsor</h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                Best Value
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Maximum visibility across directory, category, and calculator.
            </p>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-slate-900">$59</span>
              <span className="text-sm font-medium text-slate-400 line-through">$99</span>
              <span className="text-sm text-slate-500">/ 30 days</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-indigo-600" />
                <span>Everything in Featured Listing (permanent)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-indigo-600" />
                <span>Pinned #1 spot in your chosen category</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-indigo-600" />
                <span>Highlighted in Stack Cost Calculator presets</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-indigo-600" />
                <span>Direct UTM-tracked referral link</span>
              </li>
            </ul>
          </div>

          <a
            href={CHECKOUT_LINKS.categorySponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <span>Sponsor a Category — $59</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-slate-500">
        Questions or custom bundle sponsorships? Email{" "}
        <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline hover:text-slate-800">
          {SITE_CONFIG.contactEmail}
        </a>
        .
      </p>
    </div>
  );
}
