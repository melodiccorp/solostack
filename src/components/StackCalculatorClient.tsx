"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, SaasTool } from "@/data/tools";
import { CHECKOUT_LINKS, getToolOutboundUrl } from "@/config/affiliates";
import { CheckIcon, ExternalLinkIcon } from "./Icons";

const PRESETS: { id: string; label: string; slugs: string[] }[] = [
  {
    id: "lean",
    label: "Lean Launch Stack ($0–$2/mo)",
    slugs: ["carrd", "kit", "gumroad", "make"],
  },
  {
    id: "newsletter",
    label: "Newsletter Business Stack",
    slugs: ["beehiiv", "framer", "lemon-squeezy", "plausible"],
  },
  {
    id: "all-in-one",
    label: "Solo Course & Funnel Stack",
    slugs: ["systeme-io", "lemon-squeezy", "make"],
  },
];

export function StackCalculatorClient({ tools }: { tools: SaasTool[] }) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "kit",
    "framer",
    "lemon-squeezy",
    "make",
  ]);
  const [billingStage, setBillingStage] = useState<"starting" | "scaling">("scaling");

  const toggleTool = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const selectedTools = useMemo(
    () => tools.filter((t) => selectedSlugs.includes(t.slug)),
    [tools, selectedSlugs]
  );

  const monthlyCost = useMemo(() => {
    return selectedTools.reduce((sum, tool) => {
      const price =
        billingStage === "starting" ? tool.startingPriceMonthly : tool.typicalPaidMonthly;
      return sum + price;
    }, 0);
  }, [selectedTools, billingStage]);

  const annualCost = monthlyCost * 12;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Left 2 Columns: Tool Selector */}
      <div className="space-y-6 lg:col-span-2">
        {/* Presets + Stage Toggle */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick Presets
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedSlugs(preset.slugs)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Cost Stage
            </p>
            <div className="mt-2 inline-flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setBillingStage("starting")}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  billingStage === "starting"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Starting ($0+)
              </button>
              <button
                type="button"
                onClick={() => setBillingStage("scaling")}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  billingStage === "scaling"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Scaling (Paid)
              </button>
            </div>
          </div>
        </div>

        {/* Grouped Tools */}
        {CATEGORIES.map((category) => {
          const catTools = tools.filter((t) => t.categorySlug === category.slug);
          return (
            <div key={category.slug} className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                {category.name}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {catTools.map((tool) => {
                  const isSelected = selectedSlugs.includes(tool.slug);
                  const displayPrice =
                    billingStage === "starting"
                      ? tool.startingPriceMonthly
                      : tool.typicalPaidMonthly;

                  return (
                    <button
                      key={tool.slug}
                      type="button"
                      onClick={() => toggleTool(tool.slug)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            isSelected
                              ? "border-indigo-600 bg-indigo-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isSelected && <CheckIcon className="h-3.5 w-3.5" />}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{tool.name}</p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                            {tool.tagline}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-slate-900">
                        ${displayPrice}/mo
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Column: Sticky Cost Summary */}
      <div className="lg:col-span-1">
        <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">Your Monthly SaaS Burn</h3>
          <p className="mt-1 text-xs text-slate-500">
            {billingStage === "starting"
              ? "Estimated entry cost using free/starter plans."
              : "Estimated cost once your audience & revenue grow."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-900 p-4 text-white">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Monthly
              </p>
              <p className="mt-1 text-2xl font-extrabold">${monthlyCost}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Yearly
              </p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-400">${annualCost}</p>
            </div>
          </div>

          {monthlyCost > 80 && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <strong>Cost-Saving Tip:</strong> Your stack is over $80/mo. Consider consolidating
              email, funnels, and courses into{" "}
              <Link href="/tools/systeme-io" className="font-semibold underline">
                Systeme.io ($27/mo)
              </Link>{" "}
              to save up to 50%.
            </div>
          )}

          <div className="mt-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Selected Tools ({selectedTools.length})</span>
              {selectedTools.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="text-slate-400 hover:text-slate-700"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedTools.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-400">
                Select tools on the left to calculate your stack cost.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {selectedTools.map((tool) => {
                  const price =
                    billingStage === "starting"
                      ? tool.startingPriceMonthly
                      : tool.typicalPaidMonthly;
                  return (
                    <li
                      key={tool.slug}
                      className="flex items-center justify-between py-2 text-sm"
                    >
                      <a
                        href={getToolOutboundUrl(tool.slug, tool.websiteUrl)}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-indigo-600"
                      >
                        <span>{tool.name}</span>
                        <ExternalLinkIcon className="h-3 w-3 text-slate-400" />
                      </a>
                      <span className="font-semibold text-slate-700">${price}/mo</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Skip the Setup Headaches
            </p>
            <h4 className="mt-1 text-sm font-bold text-slate-900">
              The Lean Solopreneur Stack OS ($15)
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Get our Notion launch tracker, SaaS SOP checklists, and automation prompts to launch
              in a weekend.
            </p>
            <a
              href={CHECKOUT_LINKS.digitalProduct}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <span>Get the Stack OS — $15</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
