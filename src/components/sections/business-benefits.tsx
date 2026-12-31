import Link from "next/link";
import { ArrowRight, Building2, Coins, FileCheck2, GitBranch, ChartNoAxesCombined, Settings2, CircleHelp } from "lucide-react";
import { FeatureHeading, FeatureTable } from "./features-shared";

const purchaseSteps = [
  "A department raises a purchase requisition for the materials it needs.",
  "Purchasing sends an enquiry or records supplier quotations.",
  "The buyer issues a purchase order to the chosen supplier.",
  "Stores checks the delivery against the purchase order.",
  "The inventory team records the quantity received.",
  "Accounts compares the supplier invoice with the order and goods receipt.",
  "Accounts records the payable and reviews the ledger and related reports.",
];

const configuration = [
  { title: "Workflows", icon: GitBranch, question: "Where does an enquiry become an invoice? How does a requisition move through to goods receipt?" },
  { title: "Authorisation", icon: FileCheck2, question: "Which documents need approval, and who can authorise them?" },
  { title: "Reports", icon: ChartNoAxesCombined, question: "Which figures do managers need by company, item, customer or supplier?" },
  { title: "Operating model", icon: Settings2, question: "Do your teams trade, distribute, manufacture or combine these activities?" },
];

export default function BusinessWorkflows() {
  return (
    <>
      <section id="purchase-workflow" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-14 sm:px-8 sm:py-20 xl:px-0">
        <div className="mb-9 max-w-3xl">
          <FeatureHeading>How Does ERP Connect Accounting, Inventory and Purchasing?</FeatureHeading>
          <p className="text-lg leading-relaxed">
            The purchase order shows what you ordered. The goods receipt shows what arrived.
            Accounts can compare both records with the supplier’s invoice.
          </p>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
          <ol className="relative space-y-4 leading-relaxed text-slate-700 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-teal-200">
            {purchaseSteps.map((step, index) => (
              <li key={step} className="relative flex min-h-10 items-center gap-4">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-teal-50 text-sm font-bold tabular-nums text-teal-800">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <aside className="space-y-5 rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-blue-50 p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">500 units ordered, 450 received</h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                ["Ordered", "500", "text-slate-900"],
                ["Received", "450", "text-emerald-700"],
                ["Shortfall", "50", "text-amber-700"],
              ].map(([label, value, tone]) => (
                <div key={label} className="min-w-0 rounded-xl border border-white bg-white/90 px-1 py-4 text-center shadow-xs sm:px-3">
                  <div className={`text-2xl font-bold tabular-nums sm:text-3xl ${tone}`}>{value}</div>
                  <div className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">{label}</div>
                </div>
              ))}
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 text-sm font-medium text-slate-600">
                <span>Goods received</span><span className="font-semibold text-emerald-800">90%</span>
              </div>
              <div role="meter" aria-label="Percentage of purchase order received" aria-valuemin={0} aria-valuemax={100} aria-valuenow={90} className="flex h-2.5 overflow-hidden rounded-full bg-amber-100">
                <div className="w-[90%] rounded-full bg-gradient-to-r from-teal-500 to-emerald-600" />
              </div>
            </div>
            <p className="leading-relaxed">
              A distributor can identify the 50-unit shortfall before processing the invoice.
              A manufacturer can check whether enough raw material arrived to start production.
            </p>
            <div className="flex items-start gap-3 rounded-xl border border-teal-100 bg-white/80 p-4">
              <CircleHelp aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-700" />
              <p className="text-sm leading-relaxed">During your demo, ask which stock and ledger entries post automatically and which require manual entry.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-gradient-to-br from-[#f5f9ff] via-white to-[#eafaf5] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <FeatureHeading>How Does ERP Help Manage Multiple Companies and Currencies?</FeatureHeading>
            <p className="text-lg leading-relaxed">
              BAY53 supports multi-company and multi-currency accounting. A group can maintain
              separate records for its trading and manufacturing companies. An importer can
              record supplier purchases in a foreign currency and other transactions in its local currency.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-blue-800"><Building2 aria-hidden="true" className="size-5" /> Multi-company</span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-teal-100 bg-white px-4 py-3 text-sm font-semibold text-teal-800"><Coins aria-hidden="true" className="size-5" /> Multi-currency</span>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-4 text-xl font-semibold">Questions for your demo</h3>
            <ul className="list-disc space-y-3 pl-5 leading-relaxed text-slate-600 marker:text-emerald-600">
              <li>How do we enter and update exchange rates?</li>
              <li>How does the system handle exchange differences?</li>
              <li>Can we review reports for each company separately?</li>
              <li>Does the system support consolidated group reporting?</li>
              <li>How would we record inter-company transactions?</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 xl:px-0">
        <div className="mb-8 max-w-3xl">
          <FeatureHeading>ERP System Functionality and Business Operations</FeatureHeading>
          <p className="text-lg leading-relaxed">
            Follow a transaction from start to finish to see which teams share records,
            where approvals apply and what each team needs to check.
          </p>
        </div>
        <FeatureTable
          caption="How teams coordinate common business events"
          columns={["Business event", "Departments involved", "Information to coordinate"]}
          rows={[
            ["A customer confirms an order", "Sales, stores and accounts", "Items, quantities, delivery and billing details"],
            ["Stock needs replenishment", "Stores and purchasing", "Available quantities and purchasing requirements"],
            ["Goods move to another branch or plant", "Stores at both locations", "Transfer quantities and locations"],
            ["A production order is raised", "Planning, stores and production", "BOM materials and production operations"],
            ["A customer returns goods", "Sales, stores and accounts", "Returned quantities and the credit note"],
          ]}
        />
      </section>

      <section className="border-y border-slate-100 bg-[#f4f9fb] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <FeatureHeading>ERP Configuration and Customisation for Business Requirements</FeatureHeading>
            <p className="mb-5 text-lg leading-relaxed">
              The BAY53 team reviews your requirements to identify what existing features can
              handle, what can be configured and what needs custom development. Agree on scope,
              cost, responsibilities and timelines before development begins.
            </p>
            <Link href="/contact#sales" className="inline-flex items-center gap-2 font-semibold text-blue-700 underline-offset-4 hover:underline">
              Contact Sales to Discuss Your ERP Requirements <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {configuration.map(({ title, question, icon: Icon }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <Icon aria-hidden="true" className="mb-3 size-6 text-teal-700" />
                <dt className="mb-1.5 font-semibold text-slate-900">{title}</dt>
                <dd className="text-sm leading-relaxed text-slate-600">{question}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 xl:px-0">
        <div className="mb-8 max-w-3xl">
          <FeatureHeading>ERP Reporting and Business Visibility</FeatureHeading>
          <p className="text-lg leading-relaxed">
            Choose a report for the question you need to answer, from outstanding balances to stock that needs reordering.
          </p>
        </div>
        <FeatureTable
          caption="Financial and operational reports in BAY53 ERP"
          columns={["Business area", "Reports", "What to review"]}
          rows={[
            ["Finance", "Trial balance, balance sheet, profit and loss statement, receivables and payables", "Financial position and outstanding balances"],
            ["Inventory", "Stock summary, stock ledger, goods receipt, issue and transfer registers, reorder-level reports", "Stock movement and replenishment requirements"],
            ["Purchasing", "Purchase summaries and quotation comparison reports", "Purchasing activity and supplier quotations"],
            ["Sales", "Sales registers and pending sales order or invoice reports", "Sales transactions and open documents"],
          ]}
        />
        <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed">
          Ask to see filters, date ranges, company-level views and export options. If you manufacture
          goods, bring a product example and request the production and costing reports for it.
        </p>
      </section>
    </>
  );
}
