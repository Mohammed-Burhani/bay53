import type { Metadata } from "next";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import Modules from "@/components/sections/modules";
import Testimonials from "@/components/sections/testimonials";
import BlogSection from "@/components/sections/blog-section";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Modules />
        <Testimonials />
        <BlogSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
