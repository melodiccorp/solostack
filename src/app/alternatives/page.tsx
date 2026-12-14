import type { Metadata } from "next";
import Link from "next/link";
import { getAllAlternativeTargets } from "@/data/tools";

export const metadata: Metadata = {
  title: "Best Software Alternatives for Solopreneurs",
  description:
    "Compare lean, creator-friendly alternatives to expensive or bloated software like Mailchimp, Stripe, Kajabi, and WordPress.",
};

export default function AlternativesIndexPage() {
  const targets = getAllAlternativeTargets();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Software Alternatives for Creators
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Switch away from expensive or restrictive platforms. Pick a tool below to see curated
          solopreneur-friendly alternatives.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {targets.map((target) => (
          <Link
            key={target.slug}
            href={`/alternatives/${target.slug}`}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm"
          >
            <div>
              <p className="font-bold text-slate-900">{target.name} Alternatives</p>
              <p className="mt-0.5 text-xs text-slate-500">
                {target.count} vetted {target.count === 1 ? "option" : "options"}
              </p>
            </div>
            <span className="text-sm font-semibold text-indigo-600">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
