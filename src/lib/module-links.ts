import { getAllModules } from "@/lib/sanity-queries";

const moduleRoutes = {
  accounting: {
    slugs: ["accounting", "financial-accounting", "smart-accounting"],
    titlePattern: /accounting|finance/i,
  },
  inventory: {
    slugs: ["inventory", "inventory-management", "stock-management"],
    titlePattern: /inventory|stock management/i,
  },
  sales: {
    slugs: ["sales", "sales-and-distribution", "billing-and-invoicing", "billing-invoicing", "billing"],
    titlePattern: /sales|billing|invoicing/i,
  },
  purchasing: {
    slugs: ["purchasing", "purchase", "procurement", "purchasing-and-vendor-management"],
    titlePattern: /purchas|procurement|vendor/i,
  },
  production: {
    slugs: ["production", "manufacturing", "production-management"],
    titlePattern: /production|manufacturing/i,
  },
  crm: {
    slugs: ["crm", "customer-relationship-management"],
    titlePattern: /crm|customer relationship/i,
  },
  quality: {
    slugs: ["quality-management", "quality", "quality-control"],
    titlePattern: /quality/i,
  },
};

export type ModuleKey = keyof typeof moduleRoutes;
type PublishedModule = { slug: string; title: string };

// Sanity editors can change the slug. Prefer known URLs, then try the published title.
export async function getModuleLink() {
  const modules = await getAllModules();
  const published: PublishedModule[] = Array.isArray(modules)
    ? modules.filter((module): module is PublishedModule =>
        typeof module?.slug === "string" && module.slug.trim().length > 0 &&
        typeof module.title === "string"
      )
    : [];

  return (key: ModuleKey) => {
    const { slugs, titlePattern } = moduleRoutes[key];
    const match = slugs
      .map((slug) => published.find((module) => module.slug === slug))
      .find(Boolean) ?? published.find((module) => titlePattern.test(module.title));
    return match ? "/modules/" + encodeURIComponent(match.slug) : undefined;
  };
}
