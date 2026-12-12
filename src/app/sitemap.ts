import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/how-it-works", "/areas", "/investors", "/faq", "/about", "/contact", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...cities.map((c) => ({ url: `${site.url}/areas/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
