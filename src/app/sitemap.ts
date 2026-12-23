import type { MetadataRoute } from "next";
import { PRIVACY_HREF, SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${PRIVACY_HREF}`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
