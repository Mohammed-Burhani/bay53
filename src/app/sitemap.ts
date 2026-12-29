import type { MetadataRoute } from "next";
import { client } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site";

export const revalidate = 300;

const marketingPaths = [
  "/",
  "/about",
  "/blog",
  "/contact",
  "/features",
  "/modules",
  "/pricing",
];

type SitemapDocument = {
  type: "blog" | "module";
  slug: string;
  lastModified: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const documents = await client.fetch<SitemapDocument[]>(
    `*[_type in ["blog", "module"] && defined(slug.current) && slug.current != ""]
      | order(_type asc, slug.current asc) {
        "type": _type,
        "slug": slug.current,
        "lastModified": _updatedAt
      }`,
    {},
    { next: { revalidate } },
  );

  return [
    ...marketingPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...documents.map(({ type, slug, lastModified }) => {
      const section = type === "blog" ? "blog" : "modules";
      return {
        url: `${SITE_URL}/${section}/${encodeURIComponent(slug)}`,
        lastModified,
      };
    }),
  ];
}
