import type { Metadata } from "next";
import { TOOLS } from "@/data/tools";
import { StackCalculatorClient } from "@/components/StackCalculatorClient";

export const metadata: Metadata = {
  title: "Solopreneur SaaS Stack Cost Calculator",
  description:
    "Calculate your monthly and annual SaaS burn rate as a solo founder or digital creator, and discover lean alternatives.",
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Solopreneur Stack Cost Calculator
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Select the tools you plan to use and compare your entry-level vs. scaling monthly burn.
        </p>
      </div>

      <div className="mt-8">
        <StackCalculatorClient tools={TOOLS} />
      </div>
    </div>
  );
}
