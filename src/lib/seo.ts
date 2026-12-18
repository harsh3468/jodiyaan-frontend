import { APP_NAME, SITE_SEO, SITE_URL } from "@/lib/constants";

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: APP_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${SITE_SEO.iconPath}`,
        description: SITE_SEO.description,
      },
      {
        "@type": "WebSite",
        name: APP_NAME,
        url: SITE_URL,
        description: SITE_SEO.description,
        inLanguage: "en-IN",
      },
    ],
  };
}
