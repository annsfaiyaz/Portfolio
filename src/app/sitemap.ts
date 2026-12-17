import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";
import { cases, industries, services } from "@/data/solutions";
import { articles } from "@/data/insights";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/privacy/",
    "/readiness/",
    ...services.map((item) => "/services/" + item.slug + "/"),
    ...industries.map((item) => "/industries/" + item.slug + "/"),
    ...cases.map((item) => "/work/" + item.slug + "/"),
    ...articles.map((item) => "/insights/" + item.slug + "/"),
  ];
  return paths.map((path) => ({ url: site.domain + path }));
}
