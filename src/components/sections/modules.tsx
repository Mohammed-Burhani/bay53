import Link from "next/link";
import {
  BarChart3,
  Package,
  TrendingUp,
  ShoppingCart,
  Factory,
  Users,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllModules } from "@/lib/sanity-queries";

const coreModules = [
  {
    title: "Financial Accounting",
    description: "Manage the general ledger, receivables, payables, invoices, payments and financial reporting. Know what is owed, what is due and what has been paid.",
    icon: BarChart3,
    slugs: ["accounting", "financial-accounting", "smart-accounting"],
    titlePattern: /accounting|finance/i,
    linkLabel: "Explore smart accounting",
  },
  {
    title: "Inventory Management",
    description: "Record stock receipts, issues and transfers, verify stock and set reorder levels so replenishment is planned rather than reactive.",
    icon: Package,
    slugs: ["inventory", "inventory-management", "stock-management"],
    titlePattern: /inventory|stock management/i,
    linkLabel: "See inventory management",
  },
  {
    title: "Sales, Billing and Invoicing",
    description: "Prepare quotations, convert them into sales orders, manage deliveries and invoices, and record sales returns.",
    icon: TrendingUp,
    slugs: ["sales", "sales-and-distribution", "billing-and-invoicing", "billing-invoicing", "billing"],
    titlePattern: /sales|billing|invoicing/i,
    linkLabel: "View billing and invoicing",
  },
  {
    title: "Purchasing and Vendor Management",
    description: "Control requisitions, supplier quotations, purchase orders and goods receipts, with vendor information maintained alongside each purchase.",
    icon: ShoppingCart,
    slugs: ["purchasing", "purchase", "procurement", "purchasing-and-vendor-management"],
    titlePattern: /purchas|procurement|vendor/i,
    linkLabel: "Explore purchasing",
  },
  {
    title: "Production",
    description: "Define Bills of Materials and routing, plan production, raise production orders and track production costing.",
    icon: Factory,
    slugs: ["production", "manufacturing", "production-management"],
    titlePattern: /production|manufacturing/i,
    linkLabel: "Explore production",
  },
  {
    title: "CRM",
    description: "Centralise contacts and leads, track opportunities, automate follow-up reminders and review conversion through sales analytics. Manage customer communication by email, calls and chat.",
    icon: Users,
    slugs: ["crm", "customer-relationship-management"],
    titlePattern: /crm|customer relationship/i,
    linkLabel: "Discover BAY53 CRM",
  },
  {
    title: "Quality Management",
    description: "Inspect raw materials, monitor work in progress and check finished goods. Receive defect alerts, manage inspection tasks, track compliance and analyse recurring defects.",
    icon: ShieldCheck,
    slugs: ["quality-management", "quality", "quality-control"],
    titlePattern: /quality/i,
    linkLabel: "Explore quality management",
  },
];

type PublishedModule = { slug: string; title: string };

export default async function IntegratedModules() {
  // Keep the approved homepage copy independent of CMS availability, while
  // resolving detail links only to modules that actually exist in Sanity.
  const modules = await getAllModules();
  const published: PublishedModule[] = Array.isArray(modules)
    ? modules.filter((module): module is PublishedModule =>
        typeof module?.slug === "string" && module.slug.length > 0 &&
        typeof module.title === "string"
      )
    : [];

  return (
    <section id="core-modules" className="scroll-mt-28 py-20 px-4 bg-gradient-to-br from-[#f0fdf4] via-white to-[#ecfeff]">
      <div className="max-w-[1280px] px-2 sm:px-7 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[36px] md:text-[40px] font-bold text-[#0f172a] mb-4 tracking-tight leading-tight">
            Core ERP <span className="gradient-text">Modules</span>
          </h2>
          <p className="text-[20px] text-[#475569] max-w-3xl mx-auto leading-relaxed">
            Manage your operations through seven connected business functions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreModules.map(({ title, description, icon: Icon, slugs, titlePattern, linkLabel }) => {
            const match = slugs
              .map((slug) => published.find((module) => module.slug === slug))
              .find(Boolean) ?? published.find((module) => titlePattern.test(module.title));

            return (
              <article
                key={title}
                className="rounded-xl bg-white/80 backdrop-blur-sm shadow-lg border-2 border-white/50 hover:border-[#60a5fa]/30 hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center p-6 pt-8"
              >
                <div aria-hidden="true" className="w-16 h-16 bg-gradient-to-br from-[#60a5fa]/20 to-[#10b981]/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-[#60a5fa] group-hover:to-[#10b981] transition-all duration-300">
                  <Icon size={32} className="text-[#60a5fa] group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-[18px] font-semibold text-[#0f172a] mb-3 tracking-tight">{title}</h3>
                <p className="text-[14px] text-[#475569] leading-relaxed flex-1">{description}</p>
                <Link
                  href={match ? "/modules/" + encodeURIComponent(match.slug) : "/modules"}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  {match ? linkLabel : "Explore " + title}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button asChild className="shadow-lg bg-gradient-to-r from-[#60a5fa] to-[#10b981] hover:from-[#60a5fa]/90 hover:to-[#10b981]/90 border-0 font-semibold">
            <Link href="/modules">Explore All Modules <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
