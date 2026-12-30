import { SITE_URL } from "@/lib/site";

export const homeTitle = "ERP Software UAE | Trading & Manufacturing ERP | BAY53";
export const homeDescription =
  "BAY53 ERP connects accounting, inventory, purchasing, sales and production for trading, distribution and manufacturing firms in the UAE. Book a demo.";

export const homepageFaqs = [
  {
    question: "What is ERP software?",
    answer: "ERP software manages core business functions such as accounting, purchasing, inventory, sales and production through connected modules.",
  },
  {
    question: "Who is BAY53 ERP designed for?",
    answer: "SMEs and growing businesses, especially in trading, distribution and manufacturing.",
  },
  {
    question: "Which modules does BAY53 include?",
    answer: "Accounting, purchasing, inventory, sales and billing, production, CRM and quality management.",
  },
  {
    question: "Can BAY53 support both trading and manufacturing?",
    answer: "Yes. It has purchasing, stock, sales and accounting functions for trading, plus Bills of Materials (BOM), routing, production planning, production orders and costing for manufacturing.",
  },
  {
    question: "Can BAY53 ERP be customised?",
    answer: "Customisation requirements are reviewed against your processes, with scope and timeline confirmed for each requirement.",
  },
  {
    question: "What should I prepare for a demo?",
    answer: "Your industry, number of users, companies and locations, current tools, key workflows and the reports you need.",
  },
];

const canonicalUrl = SITE_URL + "/";
const organizationId = canonicalUrl + "#organization";

export const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Burhani Technologies",
      url: canonicalUrl,
      brand: { "@type": "Brand", name: "BAY53" },
      email: "info@burhanitechnologies.com",
      telephone: "+91-72990-02152",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": canonicalUrl + "#website",
      url: canonicalUrl,
      name: "BAY53",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "SoftwareApplication",
      "@id": canonicalUrl + "#software",
      name: "BAY53 ERP",
      applicationCategory: "BusinessApplication",
      url: canonicalUrl,
      publisher: { "@id": organizationId },
    },
    {
      "@type": "FAQPage",
      "@id": canonicalUrl + "#faq",
      mainEntity: homepageFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};
