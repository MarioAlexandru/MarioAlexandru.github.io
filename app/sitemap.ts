import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/servicii/creare-site/", "/servicii/instalare-windows/"].map((p) => ({ url: SITE + p, lastModified: "2026-12-20" }));
}
