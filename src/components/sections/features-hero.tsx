import { ArrowDown, Factory, Truck } from "lucide-react";
import { FeatureActions } from "./features-shared";

const industries = [
  {
    title: "Trading and distribution",
    icon: Truck,
    href: "#trading",
    description: "Follow a purchase from the supplier to the warehouse, then track stock, customer orders, deliveries, invoices and payments.",
  },
  {
    title: "Manufacturing",
    icon: Factory,
    href: "#manufacturing",
    description: "Check materials against the Bill of Materials (BOM), define routing, plan production orders and review costs.",
  },
];

export default function FeaturesHero() {
  return (
    <section className="hero-gradient px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            ERP Software <span className="gradient-text">Features</span> for UAE Businesses
          </h1>
          <p className="mb-8 text-lg leading-relaxed md:text-xl">
            BAY53 ERP connects accounting, inventory, purchasing, sales, distribution and production.
            Your teams can follow the same order across departments without re-entering the details in separate spreadsheets.
          </p>
          <FeatureActions />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {industries.map(({ title, icon: Icon, description, href }) => (
            <a key={href} href={href} className="rounded-xl border border-white bg-white/80 p-6 shadow-soft transition-shadow hover:shadow-lg">
              <span className="flex items-center gap-3 text-lg font-semibold text-slate-900">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-emerald-700" />
                {title}
                <ArrowDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-blue-700" />
              </span>
              <p className="mt-3 leading-relaxed">{description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
