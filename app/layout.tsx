import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BagDrawer } from "@/components/commerce/bag-drawer";
import { PageTransition } from "@/components/motion/page-transition";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Grain } from "@/components/ui/grain";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "INFINITE AURA", template: "%s — INFINITE AURA" },
  description: "Dress Different. Wear Aura. Heavy silhouettes made for taking up space.",
  applicationName: "INFINITE AURA",
  keywords: ["luxury clothing", "oversized clothing", "heavyweight cotton", "independent fashion"],
  authors: [{ name: "INFINITE AURA" }],
  creator: "INFINITE AURA",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "INFINITE AURA",
    title: "INFINITE AURA",
    description: "Dress Different. Wear Aura.",
  },
  twitter: {
    card: "summary_large_image",
    title: "INFINITE AURA",
    description: "Dress Different. Wear Aura.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "INFINITE AURA",
              url: siteConfig.url,
              slogan: "Dress Different. Wear Aura.",
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <AppProviders>
          <div id="site-shell">
            <SiteHeader />
            <PageTransition>
              {children}
              <SiteFooter />
            </PageTransition>
          </div>
          <BagDrawer />
          <CustomCursor />
          <Grain />
        </AppProviders>
      </body>
    </html>
  );
}
