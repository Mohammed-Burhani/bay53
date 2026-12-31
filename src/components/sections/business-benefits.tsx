import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  ["Workflows", "Where does an enquiry become an invoice? How does a requisition move through to goods receipt?"],
  ["Authorisation", "Which documents need approval, and who can authorise them?"],
  ["Reports", "Which figures do managers need by company, item, customer or supplier?"],
  ["Operating model", "Do your teams trade, distribute, manufacture or combine these activities?"],
];

export default function BusinessWorkflows() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="mx-auto mb-9 max-w-3xl text-center">
          <FeatureHeading>How Does ERP Connect Accounting, Inventory and Purchasing?</FeatureHeading>
          <p className="text-lg leading-relaxed">
            The purchase order shows what you ordered. The goods receipt shows what arrived.
            Accounts can compare both records with the supplier’s invoice.
          </p>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <ol className="list-decimal space-y-4 pl-7 leading-relaxed text-slate-700 marker:font-bold marker:text-blue-700">
            {purchaseSteps.map((step) => <li key={step} className="pl-2">{step}</li>)}
          </ol>
          <aside className="space-y-4 rounded-xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-slate-900">500 units ordered, 450 received</h3>
            <p className="leading-relaxed">
              A distributor can identify the 50-unit shortfall before processing the invoice.
              A manufacturer can check whether enough raw material arrived to start production.
            </p>
            <p className="leading-relaxed">
              During your demo, ask which stock and ledger entries post automatically and which require manual entry.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#f0fdf4] via-white to-[#ecfeff] px-4 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <FeatureHeading>How Does ERP Help Manage Multiple Companies and Currencies?</FeatureHeading>
            <p className="text-lg leading-relaxed">
              BAY53 supports multi-company and multi-currency accounting. A group can maintain
              separate records for its trading and manufacturing companies. A UAE importer can
              record supplier purchases in a foreign currency and local transactions in AED.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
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

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="mx-auto mb-8 max-w-3xl text-center">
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

      <section className="bg-gradient-to-br from-[#ecfeff] via-white to-[#f0fdf4] px-4 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <FeatureHeading>ERP Configuration and Customisation for Business Requirements</FeatureHeading>
            <p className="mb-5 text-lg leading-relaxed">
              The BAY53 team reviews your requirements to identify what existing features can
              handle, what can be configured and what needs custom development. Agree on scope,
              cost, responsibilities and timelines before development begins.
            </p>
            <Link href="/contact#sales" className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
              Contact Sales to Discuss Your ERP Requirements <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
          <dl className="divide-y divide-slate-200">
            {configuration.map(([area, question]) => (
              <div key={area} className="py-4 first:pt-0 last:pb-0">
                <dt className="mb-1 text-lg font-semibold text-slate-900">{area}</dt>
                <dd className="leading-relaxed text-slate-600">{question}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="mx-auto mb-8 max-w-3xl text-center">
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
