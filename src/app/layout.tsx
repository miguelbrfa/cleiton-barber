import type { Metadata, Viewport } from "next";
import "./globals.css";

import { CookieBanner } from "@/components/cookie-banner";
import { PreferenceProvider } from "@/components/preference-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { buildLocalBusinessJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://cleitonbarber.pt"),
  title: {
    default: "CLEITON BARBER | Barbearia em Castelo Branco",
    template: "%s | CLEITON BARBER",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "barbearia Castelo Branco",
    "barbeiro Castelo Branco",
    "corte masculino",
    "barba",
    "Cleiton Barber",
  ],
  openGraph: {
    title: "CLEITON BARBER | Barbearia em Castelo Branco",
    description: site.description,
    type: "website",
    locale: "pt_PT",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "CLEITON BARBER | Barbearia em Castelo Branco",
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body>
        <a href="#conteudo" className="skip-link">
          Saltar para o conteúdo
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd()) }}
        />
        <PreferenceProvider>
          <SiteHeader />
          <main id="conteudo">{children}</main>
          <SiteFooter />
          <CookieBanner />
        </PreferenceProvider>
      </body>
    </html>
  );
}
