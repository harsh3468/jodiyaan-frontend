import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { GOOGLE_TAG_MANAGER_ID } from "@/lib/analytics";
import { APP_NAME, SITE_SEO, SITE_URL } from "@/lib/constants";
import { siteJsonLd } from "@/lib/seo";
import { AuthProvider } from "@/components/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_SEO.title,
    template: `%s · ${APP_NAME}`,
  },
  description: SITE_SEO.description,
  applicationName: APP_NAME,
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FDF4EB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={SITE_SEO.locale} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content={APP_NAME} />
        <meta property="og:title" content={SITE_SEO.title} />
        <meta property="og:description" content={SITE_SEO.description} />
        <meta property="og:image" content={`${SITE_URL}${SITE_SEO.ogImagePath}`} />
        <meta property="og:image:alt" content={SITE_SEO.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_SEO.title} />
        <meta name="twitter:description" content={SITE_SEO.description} />
        <meta name="twitter:image" content={`${SITE_URL}${SITE_SEO.ogImagePath}`} />
      </head>
      <GoogleTagManager gtmId={GOOGLE_TAG_MANAGER_ID} />
      <body className="min-h-full bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
