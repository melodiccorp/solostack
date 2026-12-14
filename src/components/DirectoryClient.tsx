"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PricingTier, SaasTool } from "@/data/tools";
import { SearchIcon } from "./Icons";
import { ToolCard } from "./ToolCard";

const PRICING_FILTERS: ("All" | PricingTier)[] = ["All", "Free Tier", "Freemium", "Paid"];

export function DirectoryClient({ tools }: { tools: SaasTool[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPricing, setSelectedPricing] = useState<"All" | PricingTier>("All");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();

    return tools
      .filter((tool) => {
        if (selectedCategory !== "all" && tool.categorySlug !== selectedCategory) {
          return false;
        }
        if (selectedPricing !== "All" && tool.pricingTier !== selectedPricing) {
          return false;
        }
        if (!q) return true;

        const haystack = [
          tool.name,
          tool.tagline,
          tool.category,
          ...tool.bestFor,
          ...tool.alternativesTo,
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(q);
      })
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [tools, query, selectedCategory, selectedPricing]);

  return (
    <section className="space-y-6">
      {/* Search & Pricing Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, use cases, or 'Mailchimp alternative'..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRICING_FILTERS.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedPricing(tier)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedPricing === tier
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedCategory === "all"
              ? "bg-indigo-600 text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          All Categories ({tools.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = tools.filter((t) => t.categorySlug === cat.slug).length;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat.slug
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-900">No matching SaaS tools found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search or switching category filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
              setSelectedPricing("All");
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </section>
  );
}
