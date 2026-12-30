import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homepageFaqs } from "@/data/homepage-content";

const cardClass = "rounded-xl bg-white/80 backdrop-blur-sm border border-[#e2e8f0] shadow-lg p-6 sm:p-8";
const primaryButton = "font-semibold bg-gradient-to-r from-[#60a5fa] to-[#10b981] hover:from-[#60a5fa]/90 hover:to-[#10b981]/90 border-0 shadow-lg";
const secondaryButton = "font-semibold border-2 border-[#60a5fa] text-[#2563eb] hover:bg-[#60a5fa]/10 hover:text-[#2563eb]";

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-5 tracking-tight leading-tight">
      {children}
    </h2>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 font-semibold text-[#2563eb] hover:underline">
      {children} <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[#475569] leading-relaxed">
          <CheckCircle2 aria-hidden="true" className="size-5 text-[#10b981] mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const challenges = [
  ["Sales confirms an order without current stock information", "Delayed deliveries and follow-up calls"],
  ["Purchases are tracked in emails and spreadsheets", "Limited visibility of pending orders and vendor commitments"],
  ["Accounts re-enters sales and purchase data", "Duplicate work and mismatches"],
  ["Production plans are kept separately from stock", "Material shortages discovered too late"],
  ["Leads sit in personal inboxes", "Missed customer follow-ups"],
];

const workflows = [
  {
    title: "Buy to stock",
    steps: ["Purchase requisition", "Supplier quotation", "Purchase order", "Goods receipt", "Inventory"],
  },
  {
    title: "Quote to cash",
    steps: ["Quotation", "Sales order", "Delivery", "Invoice", "Payment"],
    note: "Sales returns are recorded within the same workflow.",
  },
  {
    title: "Plan to product",
    steps: ["Bill of Materials", "Routing", "Production planning", "Production order", "Costing", "Quality inspection"],
  },
];

export function ErpOverview() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <SectionHeading>What is BAY53 ERP?</SectionHeading>
        <p className="text-lg leading-relaxed">
          BAY53 is Enterprise Resource Planning (ERP) software by Burhani Technologies. It covers
          financial accounting, procurement, inventory, sales and distribution, production, CRM and
          quality management. It is designed for SMEs and growing businesses, particularly those
          that trade, distribute or manufacture goods.
        </p>
      </div>
    </section>
  );
}

export function BusinessChallenges() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#fef3f2] via-white to-[#ecfeff]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <SectionHeading>Where Disconnected Systems Slow Your Business Down</SectionHeading>
        </div>
        <div className="rounded-xl bg-white shadow-lg border border-[#e2e8f0] overflow-hidden">
          <table className="w-full table-fixed text-left">
            <thead className="bg-[#f1f5f9]">
              <tr>
                <th scope="col" className="w-1/2 py-4 px-4 sm:px-6 text-[#0f172a] font-semibold">What happens</th>
                <th scope="col" className="w-1/2 py-4 px-4 sm:px-6 text-[#0f172a] font-semibold border-l border-[#e2e8f0]">What it costs you</th>
              </tr>
            </thead>
            <tbody>
              {challenges.map(([problem, impact]) => (
                <tr key={problem} className="border-t border-[#e2e8f0]">
                  <td className="align-top p-4 sm:px-6 text-sm sm:text-base text-[#334155]">{problem}</td>
                  <td className="align-top p-4 sm:px-6 text-sm sm:text-base text-[#475569] border-l border-[#e2e8f0]">{impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function ConnectedWorkflows() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <SectionHeading>One Integrated ERP System for UAE Business Operations</SectionHeading>
          <p className="text-lg leading-relaxed">
            BAY53 organises work around connected modules so each department can see the information
            its next step depends on.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workflows.map(({ title, steps, note }) => (
            <article className={cardClass} key={title}>
              <h3 className="text-xl font-semibold mb-5">{title}</h3>
              <ol className="space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span aria-hidden="true" className="rounded-full size-8 shrink-0 flex items-center justify-center bg-gradient-to-br from-[#60a5fa]/20 to-[#10b981]/20 font-semibold text-[#0f172a]">
                      {index + 1}
                    </span>
                    <span className="text-[#475569]">{step}</span>
                  </li>
                ))}
              </ol>
              {note && <p className="mt-5 text-sm">{note}</p>}
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" className={secondaryButton}>
            <Link href="/features">See BAY53 Features <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function IndustrySolutions() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#ecfeff] via-white to-[#f0fdf4]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article className={cardClass + " flex flex-col"}>
          <SectionHeading>ERP for Trading and Distribution</SectionHeading>
          <p className="text-lg mb-6">
            Margins in trading depend on buying the right quantity, knowing what is available and
            collecting payments on time. BAY53 supports this entire cycle.
          </p>
          <Checklist items={[
            "Raise requisitions and purchase orders and record goods received.",
            "Track stock movements and transfers and review reorder levels.",
            "Turn quotations into orders, deliveries and invoices.",
            "Follow receivables and payables in the accounting module.",
            "Handle transactions in multiple currencies.",
          ]} />
          <div className="mt-auto pt-8">
            <TextLink href="/contact#demo">Book a trading and distribution demo</TextLink>
          </div>
        </article>
        <article className={cardClass + " flex flex-col"}>
          <SectionHeading>Manufacturing ERP Software</SectionHeading>
          <p className="text-lg mb-6">
            Production depends on materials, process sequence and cost. Connect your manufacturing,
            purchasing, inventory and quality operations with BAY53.
          </p>
          <Checklist items={[
            "Structure products with a Bill of Materials and define routing.",
            "Plan production and issue production orders.",
            "Manage purchasing and stock for the materials you use.",
            "Track production costing.",
            "Inspect quality before, during and after production.",
          ]} />
          <div className="mt-auto pt-8">
            <TextLink href="/contact#demo">Book a manufacturing demo</TextLink>
          </div>
        </article>
      </div>
    </section>
  );
}

export function BusinessStructures() {
  const capabilities = [
    ["Multi-company", "Manage accounting across more than one company."],
    ["Multi-currency", "Handle business transactions in different currencies."],
    ["Approval workflows", "Authorise documents before transactions move ahead."],
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-10">
          <SectionHeading>Manage Complex Business Structures</SectionHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map(([title, description]) => (
            <article key={title} className={cardClass}>
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyBay53() {
  const differentiators = [
    ["Trade and production together", "Support both distribution and manufacturing workflows within the same ERP system."],
    ["Quality and CRM alongside operations", "Connect customer follow-up and quality inspections with stock and accounts."],
    ["Built around your process", "Discuss configuration and customisation requirements before you commit."],
    ["Controlled approvals", "Document authorisation supports accountability across teams."],
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#fef3f2] via-white to-[#ecfeff]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-10">
          <SectionHeading>Why Choose BAY53 for Your ERP Needs?</SectionHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {differentiators.map(([title, description]) => (
            <article key={title} className={cardClass}>
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild className={primaryButton}>
            <Link href="/contact">Talk to the BAY53 Team <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function UaeAndCustomisation() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article className={cardClass + " flex flex-col"}>
          <SectionHeading>ERP Software for Dubai and the Wider UAE</SectionHeading>
          <p className="text-lg mb-6">
            Whether you operate in Dubai or another emirate, review your currencies, companies,
            approvals and reporting needs with the BAY53 team. BAY53 is developed by Burhani Technologies.
          </p>
          <div className="mt-auto"><TextLink href="/about">Read about BAY53</TextLink></div>
        </article>
        <article className={cardClass + " flex flex-col"}>
          <SectionHeading>ERP Customisation Based on Your Requirements</SectionHeading>
          <p className="text-lg mb-6">
            Every business has its own workflows and reporting priorities. Share your users,
            processes and reports with the team to see which modules apply and where customisation
            is needed. Scope and timelines are confirmed for each requirement.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-auto">
            <Button asChild className={primaryButton}>
              <Link href="/contact">Discuss Your Requirements</Link>
            </Button>
            <Button asChild variant="outline" className={secondaryButton}>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}

export function HomepageFaq() {
  return (
    <section id="faq" className="py-20 px-4 scroll-mt-28 bg-gradient-to-br from-[#ecfeff] via-white to-[#f0fdf4]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {homepageFaqs.map(({ question, answer }) => (
            <article key={question} className={cardClass}>
              <h3 className="text-lg font-semibold mb-3">{question}</h3>
              <p className="leading-relaxed">{answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomepageDemo() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#60a5fa] via-[#10b981] to-[#22d3ee]" />
      <div aria-hidden="true" className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2 className="text-[#0f172a] text-4xl md:text-5xl font-bold mb-6 leading-tight">
          See BAY53 With Your Own Workflows
        </h2>
        <p className="text-[#0f172a] text-xl mb-10 max-w-2xl mx-auto font-medium">
          Bring one real order, purchase or production scenario to the demo and see how BAY53 would handle it.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-white text-[#0f172a] hover:bg-white/95 shadow-xl w-full sm:w-auto font-semibold border-0">
            <Link href="/contact#demo">Book a Demo <ArrowRight className="size-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-2 border-[#0f172a]/50 bg-white/30 text-[#0f172a] hover:bg-white/50 hover:text-[#0f172a] w-full sm:w-auto font-semibold">
            <Link href="/blog">Read the BAY53 Blog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
