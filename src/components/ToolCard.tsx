import Link from "next/link";
import { SaasTool } from "@/data/tools";
import { getToolOutboundUrl } from "@/config/affiliates";
import { ExternalLinkIcon, SparklesIcon } from "./Icons";

export function ToolCard({ tool }: { tool: SaasTool }) {
  const outboundUrl = getToolOutboundUrl(tool.slug, tool.websiteUrl);

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
        tool.featured
          ? "border-amber-300/80 ring-1 ring-amber-200/70"
          : "border-slate-200"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-base font-bold text-slate-800">
              {tool.name.charAt(0)}
            </div>
            <div>
              <Link
                href={`/tools/${tool.slug}`}
                className="font-semibold text-slate-900 transition group-hover:text-indigo-600"
              >
                {tool.name}
              </Link>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                <Link
                  href={`/category/${tool.categorySlug}`}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  {tool.category}
                </Link>
              </div>
            </div>
          </div>

          {tool.featured && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              <SparklesIcon className="h-3 w-3" />
              Featured
            </span>
          )}
        </div>

        <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {tool.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tool.bestFor.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <span className="text-xs font-medium text-slate-500">Starts at </span>
          <span className="text-sm font-bold text-slate-900">
            {tool.startingPriceMonthly === 0 ? "$0/mo" : `$${tool.startingPriceMonthly}/mo`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/tools/${tool.slug}`}
            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Review
          </Link>
          <a
            href={outboundUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
          >
            <span>Visit</span>
            <ExternalLinkIcon className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
