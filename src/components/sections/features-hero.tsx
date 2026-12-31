import {
  ArrowDown, ArrowRight, Factory, Truck, ShoppingCart, PackageCheck, ReceiptText,
} from "lucide-react";
import { FeatureActions } from "./features-shared";

const industries = [
  {
    title: "Trading and distribution",
    icon: Truck,
    href: "#trading",
    description: "Follow a purchase from the supplier to the warehouse, then track stock, customer orders, deliveries, invoices and payments.",
    tone: "bg-blue-50 text-blue-700",
  },
  {
    title: "Manufacturing",
    icon: Factory,
    href: "#manufacturing",
    description: "Check materials against the Bill of Materials (BOM), define routing, plan production orders and review costs.",
    tone: "bg-emerald-50 text-emerald-700",
  },
];

const workflow = [
  { icon: ShoppingCart, title: "Purchasing", detail: "Purchase order", tone: "bg-blue-100 text-blue-700" },
  { icon: PackageCheck, title: "Inventory", detail: "Goods receipt", tone: "bg-emerald-100 text-emerald-700" },
  { icon: ReceiptText, title: "Accounting", detail: "Supplier invoice", tone: "bg-violet-100 text-violet-700" },
];

const sections = [
  ["#feature-overview", "Feature overview"],
  ["#core-features", "Core modules"],
  ["#purchase-workflow", "Business workflows"],
  ["#evaluation", "ERP evaluation"],
  ["#faq", "FAQs"],
];

export default function FeaturesHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f9ff] via-white to-[#eafaf5] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 size-[480px] rounded-full bg-cyan-100/60 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h1 className="mb-6 text-balance text-[2.35rem] font-bold leading-[1.12] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-[3.25rem]">
                ERP Software <span className="bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-transparent">Features</span> for UAE Businesses
              </h1>
              <p className="mb-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                BAY53 ERP connects accounting, inventory, purchasing, sales, distribution and production.
                Your teams can follow the same order across departments without re-entering the details in separate spreadsheets.
              </p>
              <FeatureActions align="start" />
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-slate-700/30 bg-gradient-to-br from-[#10243f] via-[#173a51] to-[#10564f] p-5 shadow-[0_24px_60px_-22px_rgba(15,55,74,0.6)] sm:p-7">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(94,234,212,0.22),transparent_50%)]" />
              <div className="relative">
                <h2 className="mb-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">How your teams connect</h2>
                <p className="mb-5 text-sm text-slate-200">Follow a purchase from order to invoice.</p>
                <ol className="space-y-2.5">
                  {workflow.map(({ icon: Icon, title, detail, tone }, index) => (
                    <li key={title}>
                      <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white p-3.5 sm:gap-4 sm:p-4">
                        <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}>
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-slate-900">{title}</div>
                          <div className="mt-0.5 text-sm text-slate-500">{detail}</div>
                        </div>
                      </div>
                      {index < workflow.length - 1 && <div aria-hidden="true" className="flex h-5 items-center justify-center"><ArrowDown className="size-4 text-teal-200" /></div>}
                    </li>
                  ))}
                </ol>
                <a href="#purchase-workflow" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-100 underline-offset-4 hover:underline">
                  Explore the full workflow <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:mt-12">
            {industries.map(({ title, icon: Icon, description, href, tone }) => (
              <a key={href} href={href} className="group flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg sm:p-6">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3 font-semibold text-slate-900 sm:text-lg">
                    {title}
                    <ArrowRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-blue-700 transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed sm:text-base">{description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="On this page" className="border-y border-slate-200 bg-white px-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 py-3 text-sm font-medium text-slate-600 md:justify-center md:gap-x-9">
          {sections.map(([href, label]) => (
            <a key={href} href={href} className="rounded py-2 transition-colors hover:text-blue-700 focus-visible:outline-blue-600">{label}</a>
          ))}
        </div>
      </nav>
    </>
  );
}
