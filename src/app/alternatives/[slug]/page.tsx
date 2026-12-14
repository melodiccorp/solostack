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

  return {
    title: `Best ${target.name} Alternatives for Creators & Solopreneurs`,
    description: `Looking for a better ${target.name} alternative? Compare ${target.count} curated SaaS tools built for indie founders and creators.`,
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
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Best {target.name} Alternatives
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Curated, lean alternatives to {target.name} for solo founders, newsletter writers, and
          digital product creators.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {matchingTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
