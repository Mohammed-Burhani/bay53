import type { Metadata } from "next";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Modules from "@/components/sections/modules";
import {
  ErpOverview,
  BusinessChallenges,
  ConnectedWorkflows,
  IndustrySolutions,
  BusinessStructures,
  WhyBay53,
  ErpAndCustomisation,
  HomepageFaq,
  HomepageDemo,
} from "@/components/sections/homepage-sections";
import Footer from "@/components/sections/footer";
import { homeTitle, homeDescription, homepageStructuredData } from "@/data/homepage-content";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  keywords: ["ERP software", "business management software", "trading ERP", "manufacturing ERP", "inventory management", "BAY53 ERP"],
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    type: "website",
    siteName: "BAY53",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <Hero />
        <ErpOverview />
        <BusinessChallenges />
        <ConnectedWorkflows />
        <Modules />
        <IndustrySolutions />
        <BusinessStructures />
        <WhyBay53 />
        <ErpAndCustomisation />
        <HomepageFaq />
        <HomepageDemo />
      </main>
      <Footer />
    </div>
  );
}
