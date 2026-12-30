import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative py-[80px] px-4 overflow-hidden hero-gradient">
      <div aria-hidden="true" className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-[#ff6b6b]/10 to-[#51cf66]/10 rounded-full blur-3xl animate-pulse" />
      <div aria-hidden="true" className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-[#22d3ee]/10 to-[#60a5fa]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="text-center max-w-[960px] mx-auto">
          <h1 className="text-4xl md:text-[60px] font-bold mb-6 text-[#0f172a] leading-[1.1] tracking-[-0.02em]">
            <span className="gradient-text">ERP Software UAE</span> for Trading, Distribution and Manufacturing
          </h1>

          <p className="text-[20px] text-[#334155] mb-10 max-w-[768px] mx-auto leading-[1.6]">
            BAY53 ERP brings accounting, purchasing, inventory, sales and production into one system,
            so your teams work from connected information instead of separate spreadsheets and tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="h-[64px] px-8 text-[18px] font-semibold shadow-lg hover:shadow-xl bg-gradient-to-r from-[#60a5fa] to-[#10b981] hover:from-[#60a5fa]/90 hover:to-[#10b981]/90 transition-all duration-300 border-0">
              <Link href="/contact#demo">
                Book a Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-[64px] px-8 text-[18px] font-semibold border-2 border-[#60a5fa] text-[#2563eb] hover:bg-[#60a5fa]/10 hover:shadow-lg transition-all duration-300">
              <Link href="#core-modules">Explore ERP Modules</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
