import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FeatureHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
      {children}
    </h2>
  );
}

export function FeatureActions({ onBanner = false }: { onBanner?: boolean }) {
  return (
    <div className="flex flex-col justify-center gap-4 sm:flex-row">
      <Button
        asChild
        size="lg"
        className={onBanner
          ? "h-14 bg-white px-8 text-base font-semibold text-slate-900 shadow-lg hover:bg-slate-50"
          : "h-14 bg-gradient-to-r from-blue-700 to-emerald-700 px-8 text-base font-semibold shadow-lg hover:shadow-xl"}
      >
        <Link href="/contact#demo">Book a Demo <ArrowRight aria-hidden="true" /></Link>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className={onBanner
          ? "h-14 border-2 border-slate-900/50 bg-white/30 px-8 text-base font-semibold text-slate-900 hover:bg-white/50 hover:text-slate-900"
          : "h-14 border-2 border-blue-400 px-8 text-base font-semibold text-blue-700 hover:bg-blue-50 hover:text-blue-800"}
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
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
      <table className="w-full table-fixed text-left text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere] lg:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only bg-slate-100 text-slate-900">
          <tr>
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={index === 0
                  ? (columns.length === 2 ? "w-[37%] px-5 py-4 font-semibold" : "w-1/4 px-5 py-4 font-semibold")
                  : "px-5 py-4 font-semibold"}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 max-md:block">
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="align-top max-md:block max-md:space-y-2 max-md:p-4">
              <th scope="row" className="font-semibold text-slate-900 max-md:block max-md:text-base md:px-5 md:py-4">
                {label}
              </th>
              {cells.map((cell, index) => (
                <td key={columns[index + 1]} className="max-md:block md:px-5 md:py-4">
                  {columns.length === 3 && (
                    <span aria-hidden="true" className="block font-semibold text-slate-700 md:hidden">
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
