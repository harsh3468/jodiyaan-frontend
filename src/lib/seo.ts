import {
  APP_NAME,
  CONTACT_EMAIL,
  SITE_SEO,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/constants";

export function siteJsonLd() {
  const sameAs = [SOCIAL_LINKS.instagram, SOCIAL_LINKS.whatsapp].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: APP_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${SITE_SEO.iconPath}`,
        description: SITE_SEO.description,
        ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
        ...(sameAs.length ? { sameAs } : {}),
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
