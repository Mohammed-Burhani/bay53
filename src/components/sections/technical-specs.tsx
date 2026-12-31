import { FeatureHeading, FeatureTable } from "./features-shared";
import { Check, Truck, Factory, MessageCircleQuestion } from "lucide-react";

const checklist = [
  ["Functional coverage", "Does the system cover your accounting, inventory, purchasing, sales and production needs?"],
  ["Workflow fit", "Can the vendor demonstrate one of your transactions from beginning to end?"],
  ["Reporting", "Can you produce the financial and operational reports you use?"],
  ["User authorisation", "Can you set the access and document approvals each role needs?"],
  ["Companies and currencies", "Can the system handle your entities, accounting structure and currencies?"],
  ["Customisation", "Which changes are configuration options, and which need development?"],
  ["Deployment", "Where is the system hosted, how do people access it and what infrastructure will you need?"],
  ["Data protection", "How are backups, retention, access controls and security managed?"],
  ["Support and implementation", "Who handles implementation, training and support, and on what timeline?"],
  ["Total cost", "What will licensing, implementation, customisation and maintenance cost?"],
];

const questions = [
  {
    question: "What is the difference between ERP features and ERP functionality?",
    answer: "ERP features are individual tools, such as purchase orders, stock ledgers and financial reports. ERP functionality describes what a business can accomplish by using these tools together in a workflow.",
  },
  {
    question: "What are the main components of an ERP system?",
    answer: "The usual components are finance, inventory, purchasing, sales, manufacturing and reporting modules that work with related business records.",
  },
  {
    question: "Can ERP software support both trading and manufacturing businesses?",
    answer: "Some ERP systems support both through different modules. BAY53 has purchasing, inventory, sales and accounting functions for trading, as well as BOM, routing, production planning, production orders and costing for manufacturing.",
  },
];

export default function FeatureEvaluation() {
  return (
    <>
      <section id="evaluation" className="scroll-mt-32 border-y border-slate-100 bg-gradient-to-br from-[#f4f9ff] via-white to-[#ecf9f5] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-3xl">
            <FeatureHeading>What Should Businesses Look for in an ERP System?</FeatureHeading>
            <p className="text-lg leading-relaxed">
              Ask each vendor to walk through the same business process. Check how departments
              share records and confirm the deployment model, including which services run in the cloud.
            </p>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {checklist.map(([topic, question]) => (
              <li key={topic} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700"><Check aria-hidden="true" className="size-5" /></span>
                <div>
                  <strong className="font-semibold text-slate-900">{topic}</strong>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{question}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-6 xl:grid-cols-2">
            <article id="trading" className="min-w-0 scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <Truck aria-hidden="true" className="mb-4 size-8 text-blue-700" />
              <h3 className="mb-4 text-balance text-2xl font-semibold tracking-tight text-slate-900">
                What Trading and Distribution Businesses Should Check
              </h3>
              <p className="mb-5 leading-relaxed">
                Follow a purchase through stock receipt, sales, billing and payment in the companies and currencies you use.
              </p>
              <FeatureTable
                caption="Trading and distribution demonstration checklist"
                columns={["Evaluation area", "What to ask the vendor to demonstrate"]}
                rows={[
                  ["Inventory visibility", "Stock records, transfers and reorder-level reports"],
                  ["Purchasing", "Requisition, quotation comparison, purchase order and goods receipt"],
                  ["Sales orders", "Sales order processing and pending order reports"],
                  ["Billing", "Sales invoices, credit notes and returns"],
                  ["Companies and currencies", "Company-level and foreign-currency accounting scenarios"],
                  ["Financial reporting", "Receivables, payables and financial statements"],
                ]}
              />
            </article>
            <article id="manufacturing" className="min-w-0 scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <Factory aria-hidden="true" className="mb-4 size-8 text-teal-700" />
              <h3 className="mb-4 text-balance text-2xl font-semibold tracking-tight text-slate-900">
                What Are the Essential Features of Manufacturing ERP Software?
              </h3>
              <p className="mb-5 leading-relaxed">
                Use one product to check its BOM, routing, production plan, orders and costs alongside inventory and purchasing.
              </p>
              <FeatureTable
                caption="Manufacturing demonstration checklist"
                columns={["Evaluation area", "What to ask the vendor to demonstrate"]}
                rows={[
                  ["Bill of Materials", "A product with its components and required quantities"],
                  ["Routing", "The sequence of operations for that product"],
                  ["Production planning", "How the team plans production requirements"],
                  ["Production orders", "How the team records planned production work"],
                  ["Costing", "How the team captures and reviews production costs"],
                  ["Inventory and purchasing", "How the team checks material availability and purchasing requirements"],
                ]}
              />
            </article>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-6xl scroll-mt-32 gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 xl:px-0">
        <div>
          <FeatureHeading>Frequently Asked Questions About ERP Software Features</FeatureHeading>
        </div>
        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <article key={question} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:gap-4 sm:p-6">
              <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-700" />
              <div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{question}</h3>
                <p className="leading-relaxed text-slate-600">{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
