import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FeatureHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 text-balance text-[1.75rem] font-bold leading-tight tracking-[-0.035em] text-slate-900 sm:text-3xl lg:text-[2.25rem]">
      {children}
    </h2>
  );
}

export function FeatureActions({ onBanner = false, align = "center" }: { onBanner?: boolean; align?: "center" | "start" }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${align === "start" ? "justify-start" : "justify-center"}`}>
      <Button
        asChild
        size="lg"
        className={onBanner
          ? "h-13 rounded-xl bg-white px-7 text-base font-semibold text-slate-900 shadow-lg hover:bg-slate-50"
          : "h-13 rounded-xl border-0 bg-gradient-to-r from-blue-700 to-emerald-700 px-7 text-base font-semibold text-white shadow-[0_8px_22px_-8px_rgba(5,120,110,0.65)] hover:brightness-110"}
      >
        <Link href="/contact#demo">Book a Demo <ArrowRight aria-hidden="true" /></Link>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className={onBanner
          ? "h-13 rounded-xl border border-white/40 bg-white/10 px-7 text-base font-semibold text-white hover:bg-white/20 hover:text-white"
          : "h-13 rounded-xl border border-blue-200 bg-white px-7 text-base font-semibold text-blue-700 shadow-sm hover:bg-blue-50 hover:text-blue-800"}
      >
        <Link href="/contact#sales">Contact Sales</Link>
      </Button>
    </div>
  );
}

type TableProps = {
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
} | {
  caption: string;
  columns: [string, string];
  rows: [string, string][];
};

export function FeatureTable({ caption, columns, rows }: TableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_32px_-22px_rgba(15,23,42,0.3)]">
      <table className="w-full table-fixed text-left text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere] lg:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only bg-[#e8f3f5] text-[#153d4d]">
          <tr>
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={index === 0
                  ? (columns.length === 2 ? "w-[37%] px-5 py-4 font-semibold" : "w-1/4 px-6 py-4 font-semibold")
                  : "px-5 py-4 font-semibold"}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 max-md:block">
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="align-top transition-colors even:bg-slate-50/60 hover:bg-blue-50/50 max-md:block max-md:space-y-2.5 max-md:p-5">
              <th scope="row" className="font-semibold text-[#183e50] max-md:block max-md:text-base md:px-5 md:py-4">
                {label}
              </th>
              {cells.map((cell, index) => (
                <td key={columns[index + 1]} className="max-md:block md:px-5 md:py-4">
                  {columns.length === 3 && (
                    <span aria-hidden="true" className="mb-0.5 block text-xs font-semibold text-slate-500 md:hidden">
                      {columns[index + 1]}
                    </span>
                  )}
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
