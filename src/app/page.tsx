import Link from "next/link";
import { TOOLS, getAllAlternativeTargets } from "@/data/tools";
import { DirectoryClient } from "@/components/DirectoryClient";
import { CalculatorIcon, SparklesIcon } from "@/components/Icons";

export default function HomePage() {
  const alternativeTargets = getAllAlternativeTargets().slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero Section */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <SparklesIcon className="h-3.5 w-3.5" />
          <span>Curated for Solopreneurs, Indie Founders & Creators</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Build Your Lean Creator SaaS Stack—Without Overpaying
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Compare {TOOLS.length}+ vetted tools for newsletters, digital products, global USD
          payments, and no-code automation. Estimate your monthly burn in seconds.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <CalculatorIcon className="h-4 w-4" />
            <span>Calculate Stack Cost</span>
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <span>Submit Your SaaS ($29)</span>
          </Link>
        </div>
      </section>

      {/* Main Interactive Directory */}
      <div className="mt-12">
        <DirectoryClient tools={TOOLS} />
      </div>

      {/* Programmatic SEO Internal Links: Popular Alternatives */}
      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Popular Software Alternatives
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Looking to switch from expensive or bloated tools? Explore curated creator alternatives.
            </p>
          </div>
          <Link
            href="/alternatives"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all alternatives →
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {alternativeTargets.map((target) => (
            <Link
              key={target.slug}
              href={`/alternatives/${target.slug}`}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              Best {target.name} Alternatives ({target.count})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
