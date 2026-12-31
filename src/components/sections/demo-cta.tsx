import Link from "next/link";
import { FeatureActions } from "./features-shared";

export default function DemoCTA() {
  return (
    <section className="bg-gradient-to-r from-[#60a5fa] via-[#10b981] to-[#22d3ee] px-4 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Explore BAY53 ERP for Your Business
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-slate-900">
          Bring a real order to your demo. For trading and distribution, follow it from purchasing
          and stock through delivery, invoicing and accounting. For manufacturing, bring a product
          and review its materials, routing, production orders and costs.
        </p>
        <FeatureActions onBanner />
        <p className="mt-7 text-slate-900">
          <Link className="font-semibold underline underline-offset-4" href="/pricing">Explore BAY53 Pricing</Link>
          {" or "}
          <Link className="font-semibold underline underline-offset-4" href="/about">learn more about BAY53</Link>.
        </p>
      </div>
    </section>
  );
}
