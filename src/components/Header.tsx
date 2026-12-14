import Link from "next/link";
import { SITE_CONFIG } from "@/config/affiliates";
import { CalculatorIcon, SparklesIcon } from "./Icons";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
            S
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            {SITE_CONFIG.name}
          </span>
          <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200 sm:inline-block">
            Creator Stack
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            Directory
          </Link>
          <Link
            href="/alternatives"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-900 sm:inline-block"
          >
            Alternatives
          </Link>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <CalculatorIcon className="h-4 w-4 text-indigo-600" />
            <span>Stack Calculator</span>
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <SparklesIcon className="h-3.5 w-3.5 text-amber-300" />
            <span>Submit Tool</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
