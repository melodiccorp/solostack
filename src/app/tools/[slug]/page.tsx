import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS } from "@/data/tools";
import { CHECKOUT_LINKS, getToolOutboundUrl } from "@/config/affiliates";
import { CheckIcon, ExternalLinkIcon, SparklesIcon } from "@/components/Icons";
import { ToolCard } from "@/components/ToolCard";

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};

  const title = `${tool.name} Review & Pricing for Solopreneurs`;
  const description = `${tool.tagline} ${tool.pricingNote}. Compare pros, cons, and alternatives on SoloStack.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/tools/${tool.slug}`,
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

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    notFound();
  }

  const outboundUrl = getToolOutboundUrl(tool.slug, tool.websiteUrl);
  const relatedTools = TOOLS.filter(
    (t) => t.categorySlug === tool.categorySlug && t.slug !== tool.slug
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: tool.category,
    operatingSystem: "Web",
    description: tool.description,
    url: tool.websiteUrl,
    offers: {
      "@type": "Offer",
      price: tool.startingPriceMonthly,
      priceCurrency: "USD",
    },
  };

  const faqs = [
    {
      question: `Is ${tool.name} free for solo founders?`,
      answer:
        tool.startingPriceMonthly === 0
          ? `Yes, ${tool.name} offers a free tier or free plan (${tool.pricingNote}).`
          : `${tool.name} is a paid tool starting at $${tool.startingPriceMonthly}/mo (${tool.pricingNote}).`,
    },
    {
      question: `Who is ${tool.name} best for?`,
      answer: `${tool.name} is best suited for ${tool.bestFor.join(", ")}.`,
    },
    {
      question: `What tools does ${tool.name} replace?`,
      answer:
        tool.alternativesTo.length > 0
          ? `Creators commonly use ${tool.name} as a leaner alternative to ${tool.alternativesTo.join(", ")}.`
          : `${tool.name} serves as a focused ${tool.category.toLowerCase()} solution for lean solo businesses.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Directory
        </Link>
        <span>/</span>
        <Link href={`/category/${tool.categorySlug}`} className="hover:text-slate-900">
          {tool.category}
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">{tool.name}</span>
      </nav>

      {/* Main Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-2xl font-bold text-white">
              {tool.name.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {tool.name}
                </h1>
                {tool.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                    <SparklesIcon className="h-3 w-3" />
                    Featured
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-base text-slate-600">{tool.tagline}</p>
            </div>
          </div>

          <a
            href={outboundUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <span>Visit {tool.name}</span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Overview & Pricing Strip */}
        <div className="mt-8 rounded-2xl bg-slate-50 p-5">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pricing Snapshot
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Verified Dec 2026
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pricing Model
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tool.pricingTier}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Starting / Typical Annual
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {tool.startingPriceMonthly === 0 ? "Free ($0/mo)" : `$${tool.startingPriceMonthly}/mo`}
                {tool.typicalPaidMonthly > 0 && (
                  <span className="ml-1.5 text-xs font-normal text-slate-500">
                    (~${tool.typicalPaidMonthly * 12}/yr paid)
                  </span>
                )}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pricing Details
              </p>
              <p className="mt-1 text-sm text-slate-700">{tool.pricingNote}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">Why Creators Use {tool.name}</h2>
          <p className="mt-2 leading-relaxed text-slate-600">{tool.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {tool.bestFor.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
              >
                Best for: {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800">
              Pros
            </h3>
            <ul className="mt-3 space-y-2.5">
              {tool.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Trade-offs
            </h3>
            <ul className="mt-3 space-y-2.5">
              {tool.cons.map((con) => (
                <li key={con} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alternatives Tags */}
        {tool.alternativesTo.length > 0 && (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Commonly Replaces
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {tool.alternativesTo.map((alt) => {
                const altSlug = alt
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "");
                return (
                  <Link
                    key={alt}
                    href={`/alternatives/${altSlug}`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
                  >
                    {alt} Alternative
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Tool FAQ Section */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h2 className="text-lg font-bold text-slate-900">{tool.name} Pricing &amp; FAQ</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lean Stack OS Upsell */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-5 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Launch Faster Without SaaS Bloat
            </p>
            <p className="mt-1 text-sm font-bold">
              Get The Lean Solopreneur Stack OS ($15) — Blueprint, Checklists &amp; AI Prompts
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/calculator"
              className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              Calculate Stack
            </Link>
            <a
              href={CHECKOUT_LINKS.digitalProduct}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400"
            >
              <span>Get Stack OS — $15</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900">
            More in {tool.category}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
    </>
  );
}
