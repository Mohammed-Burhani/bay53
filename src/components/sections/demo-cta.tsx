import Link from "next/link";
import { FeatureActions } from "./features-shared";

export default function DemoCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#122b57] via-[#14455d] to-[#075c51] px-5 py-16 text-center sm:px-8 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-48 size-[28rem] rounded-full border border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-56 -left-24 size-[30rem] rounded-full border border-white/10" />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="mb-5 text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
          Explore BAY53 ERP for Your Business
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-slate-100">
          Bring a real order to your demo. For trading and distribution, follow it from purchasing
          and stock through delivery, invoicing and accounting. For manufacturing, bring a product
          and review its materials, routing, production orders and costs.
        </p>
        <FeatureActions onBanner />
        <p className="mt-7 text-slate-100">
          <Link className="font-semibold underline underline-offset-4" href="/pricing">Explore BAY53 Pricing</Link>
          {" or "}
          <Link className="font-semibold underline underline-offset-4" href="/about">learn more about BAY53</Link>.
        </p>
      </div>
    </section>
  );
}
