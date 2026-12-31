import Link from "next/link";
import {
  ArrowRight, BookOpen, Boxes, ChevronDown, ClipboardCheck, Factory,
  ReceiptText, ShoppingCart, Users, type LucideIcon,
} from "lucide-react";
import { getModuleLink, type ModuleKey } from "@/lib/module-links";
import { FeatureHeading, FeatureTable } from "./features-shared";

type ModuleFeature = {
  key: ModuleKey;
  title: string;
  icon: LucideIcon;
  example: string;
  items?: string[];
  link: string;
};

const features: ModuleFeature[] = [
  {
    key: "accounting",
    title: "Financial Accounting and Financial Management",
    icon: BookOpen,
    example: "A trader can check which customers still owe money and which supplier invoices are due. A manufacturer can review material purchases and other production expenses.",
    items: [
      "Maintain the general ledger, account groups and records for customers, vendors and trading partners.",
      "Record payments, receipts, cash and bank transfers, vouchers and journal entries.",
      "Manage purchase and sales invoices, purchase returns, debit notes and credit notes.",
      "Reconcile bank accounts and track receivables, payables and ageing across companies and currencies.",
      "Review the trial balance, balance sheet, profit and loss statement, account statements, day book, cash book and bank book.",
    ],
    link: "Explore the BAY53 Accounting Module",
  },
  {
    key: "inventory",
    title: "Inventory and Stock Management",
    icon: Boxes,
    example: "Before promising delivery, a distributor can check stock on hand. A production planner can check material availability and flag items that need replenishment.",
    items: [
      "Record goods receipts, goods issues and stock transfers between stores and plants.",
      "Maintain stock journals and verify physical quantities against stock records.",
      "Review stock summaries, stock ledgers and registers for receipts, issues and transfers.",
      "Monitor minimum and maximum stock and check reorder-level reports.",
    ],
    link: "Explore BAY53 Inventory Management",
  },
  {
    key: "purchasing",
    title: "Purchasing and Procurement Management",
    icon: ShoppingCart,
    example: "A buyer can compare supplier quotations for a stock replenishment order or check which material orders are still pending before production begins.",
    items: [
      "Maintain master records for materials, services and vendors.",
      "Raise purchase requisitions and enquiries, then record and compare supplier quotations.",
      "Prepare purchase orders and record goods receipts, purchase invoices and purchase returns.",
      "Check quotation comparisons, pending purchase orders and purchase summaries.",
    ],
    link: "Explore BAY53 Purchase Management",
  },
  {
    key: "sales",
    title: "Sales, Billing and Distribution Management",
    icon: ReceiptText,
    example: "Follow an enquiry through quotation, sales order, delivery and invoice. The order records what the customer accepted, the delivery document shows what was dispatched and the invoice shows what was billed.",
    items: [
      "Maintain customer master records, sales enquiries and quotations.",
      "Record sales orders, deliveries and branch transfers.",
      "Issue sales invoices and credit notes and record sales returns.",
      "Review sales registers and reports for pending orders and invoices.",
    ],
    link: "Explore BAY53 Billing and Invoicing",
  },
  {
    key: "production",
    title: "Production Planning and Manufacturing Management",
    icon: Factory,
    example: "Compare the materials a product requires with stock on hand and open purchases before scheduling work.",
    items: [
      "Define a Bill of Materials (BOM) with each product’s components and quantities.",
      "Set the sequence of operations using routing.",
      "Plan production requirements and record the work in production orders.",
      "Review production costing for the finished product.",
    ],
    link: "Explore BAY53 Production Management",
  },
  {
    key: "crm",
    title: "CRM and Customer Management",
    icon: Users,
    example: "Customer relationship management (CRM) helps sales teams organise customer information. Bring a typical enquiry to your demo and ask the team to show how the BAY53 CRM module handles it and maintains the customer record.",
    link: "Explore the BAY53 CRM Module",
  },
  {
    key: "quality",
    title: "Quality Control and Inspection Management",
    icon: ClipboardCheck,
    example: "Quality checks compare materials, components and finished products with your specifications. Share an inspection requirement and ask the team to demonstrate the relevant steps in the BAY53 Quality Control module.",
    link: "Explore the BAY53 Quality Control Module",
  },
];

export default async function FeatureGrid() {
  const moduleLink = await getModuleLink();

  return (
    <>
      <section className="bg-white px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <FeatureHeading>What Are the Key Features of ERP Software?</FeatureHeading>
            <p className="text-lg leading-relaxed">
              A purchase affects both stock and supplier balances. A sales order connects customer
              records with stock availability, delivery and billing. See how BAY53 ERP, developed
              by Burhani Technologies, supports each part of these workflows.
            </p>
          </div>
          <FeatureTable
            caption="ERP feature categories, business needs and BAY53 capabilities"
            columns={["ERP feature category", "What businesses need", "BAY53 capabilities"]}
            rows={[
              ["Financial management", "Record transactions and review financial position", "General ledger, vouchers, invoices, receivables, payables, bank reconciliation and financial statements"],
              ["Inventory management", "Track stock quantities and movement", "Goods receipts, issues, transfers, stock verification, stock ledgers and reorder-level reports"],
              ["Procurement management", "Manage purchases and supplier transactions", "Requisitions, enquiries, quotations, purchase orders, goods receipts, invoices and returns"],
              ["Sales and distribution", "Manage customer orders and sales transactions", "Sales enquiries, quotations, orders, deliveries, invoices, returns and branch transfers"],
              ["Manufacturing management", "Plan production and review costs", "BOM, routing, production planning, production orders and costing"],
              ["Reporting", "Review business transactions", "Financial, inventory, purchasing and sales reports"],
              ["Multi-company and multi-currency", "Keep records across entities and currencies", "Multi-company and multi-currency accounting"],
              ["Authorisation", "Control selected documents", "Document authorisation. Ask which documents and approval levels apply to your process."],
            ]}
          />
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#fef3f2] via-white to-[#ecfeff] px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <FeatureHeading>Explore the Core Features of BAY53 ERP</FeatureHeading>
          </div>
          <div className="space-y-3">
            {features.map(({ key, title, icon: Icon, example, items, link }) => (
              <details key={key} open={key === "accounting"} className="group rounded-xl border border-slate-200 bg-white shadow-soft">
                <summary className="cursor-pointer list-none rounded-xl p-5 focus-visible:outline-blue-600 sm:px-7 [&::-webkit-details-marker]:hidden">
                  <h3 className="flex items-center gap-4 text-base font-semibold leading-snug text-slate-900 md:text-xl">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-emerald-100">
                      <Icon aria-hidden="true" className="size-6 text-blue-700" />
                    </span>
                    {title}
                    <ChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 text-slate-600 transition-transform group-open:rotate-180" />
                  </h3>
                </summary>
                <div className="space-y-5 px-5 pb-6 leading-relaxed text-slate-600 sm:pl-[88px] sm:pr-12">
                  <p className="leading-relaxed">{example}</p>
                  {items && (
                    <ul className="list-disc space-y-2 pl-5 marker:text-emerald-600">
                      {items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  <Link href={moduleLink(key) ?? "/modules"} className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
                    {link} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/contact#demo" className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
              Book a Demo to Review BAY53 ERP Modules <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
