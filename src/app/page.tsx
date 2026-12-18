import Link from "next/link";
import { TOOLS, getAllAlternativeTargets } from "@/data/tools";
import { CHECKOUT_LINKS } from "@/config/affiliates";
import { DirectoryClient } from "@/components/DirectoryClient";
import { CalculatorIcon, ExternalLinkIcon, SparklesIcon } from "@/components/Icons";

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

      {/* Digital Product Banner */}
      <section className="mt-14 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/30">
              <SparklesIcon className="h-3.5 w-3.5" />
              Playbook &amp; Launch Kit
            </span>
            <h2 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
              The Lean Solopreneur Stack OS ($15)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Skip the $200+/mo SaaS bloat. Get our 0-to-1 Lean Stack Blueprint, 30-Day Launch
              Checklist, SaaS Cost Audit Worksheet, and copy-paste AI prompts in one PDF kit.
            </p>
          </div>
          <a
            href={CHECKOUT_LINKS.digitalProduct}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-400"
          >
            <span>Get the Stack OS — $15</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </section>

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
