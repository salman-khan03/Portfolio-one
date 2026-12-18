import type { MetadataRoute } from "next";
import { PROFILE } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PROFILE.siteUrl.replace(/\/$/, "");
  return ["", "/about", "/experience", "/projects", "/agent", "/contact"].map((p) => ({ url: `${base}${p}/` }));
}
