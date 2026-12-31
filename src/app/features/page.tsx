import type { Metadata } from "next";
import Header from "@/components/sections/header";
import FeaturesHero from "@/components/sections/features-hero";
import FeatureGrid from "@/components/sections/feature-grid";
import BusinessWorkflows from "@/components/sections/business-benefits";
import FeatureEvaluation from "@/components/sections/technical-specs";
import DemoCTA from "@/components/sections/demo-cta";
import Footer from "@/components/sections/footer";

const title = "ERP Software Features for UAE Businesses | BAY53 ERP";
const description =
  "Explore ERP software features for UAE trading and manufacturing businesses. See how BAY53 connects accounting, inventory, purchasing, sales and production.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/features" },
  keywords: ["ERP software features", "UAE trading ERP", "manufacturing ERP", "BAY53 ERP"],
  openGraph: { title, description, url: "/features", type: "website", siteName: "BAY53" },
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <FeaturesHero />
        <FeatureGrid />
        <BusinessWorkflows />
        <FeatureEvaluation />
        <DemoCTA />
      </main>
      <Footer />
    </div>
  );
}
