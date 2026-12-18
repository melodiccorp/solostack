import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS, getAllAlternativeTargets } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function generateStaticParams() {
  return getAllAlternativeTargets().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const target = getAllAlternativeTargets().find((t) => t.slug === slug);
  if (!target) return {};

  const title = `Best ${target.name} Alternatives for Creators & Solopreneurs`;
  const description = `Looking for a better ${target.name} alternative? Compare ${target.count} curated SaaS tools built for indie founders and creators.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/alternatives/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function AlternativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const target = getAllAlternativeTargets().find((t) => t.slug === slug);

  if (!target) {
    notFound();
  }

  const matchingTools = TOOLS.filter((tool) =>
    tool.alternativesTo.some((alt) => toSlug(alt) === slug)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Directory
        </Link>
        <span>/</span>
        <Link href="/alternatives" className="hover:text-slate-900">
          Alternatives
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">{target.name}</span>
      </nav>

      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          Pricing &amp; features verified Dec 2026
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Best {target.name} Alternatives
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Curated, lean alternatives to {target.name} for solo founders, newsletter writers, and
          digital product creators.
        </p>
      </div>

      {/* Quick Comparison Table for SEO & Fast Scanning */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-4 py-3">Tool</th>
              <th className="px-4 py-3">Model</th>
              <th className="px-4 py-3">Starting</th>
              <th className="px-4 py-3">Typical Paid / Yr</th>
              <th className="px-4 py-3">Best For</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {matchingTools.map((tool) => (
              <tr key={tool.slug} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-semibold text-slate-900">
                  <Link href={`/tools/${tool.slug}`} className="hover:text-indigo-600">
                    {tool.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-slate-600">{tool.pricingTier}</td>
                <td className="px-4 py-3 font-medium text-slate-800">
                  {tool.startingPriceMonthly === 0 ? "Free" : `$${tool.startingPriceMonthly}/mo`}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {tool.typicalPaidMonthly === 0 ? "$0/yr (tx fee)" : `$${tool.typicalPaidMonthly * 12}/yr`}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{tool.bestFor.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {matchingTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
