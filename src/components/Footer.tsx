import Link from "next/link";
import { CATEGORIES } from "@/data/tools";
import { SITE_CONFIG } from "@/config/affiliates";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                S
              </span>
              <span className="font-bold text-slate-900">{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Curated SaaS tools, honest comparisons, and stack cost calculators for solopreneurs and digital creators.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Categories
            </h3>
            <ul className="mt-3 space-y-2">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-slate-600 transition hover:text-slate-900"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Resources
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/calculator" className="text-sm text-slate-600 hover:text-slate-900">
                  Stack Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/alternatives" className="text-sm text-slate-600 hover:text-slate-900">
                  Software Alternatives
                </Link>
              </li>
              <li>
                <Link href="/submit" className="text-sm text-slate-600 hover:text-slate-900">
                  Get Featured ($49)
                </Link>
              </li>
              <li>
                <Link href="/disclosure" className="text-sm text-slate-600 hover:text-slate-900">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              For SaaS Founders
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              Reach creators actively building their tech stack.
            </p>
            <Link
              href="/submit"
              className="mt-3 inline-block rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Promote your SaaS →
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <p>
            Some outbound links are affiliate links.{" "}
            <Link href="/disclosure" className="underline hover:text-slate-800">
              Learn more
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
