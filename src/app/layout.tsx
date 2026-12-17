import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/data/portfolio";
import { themeCSS } from "@/config/theme";
import { Header } from "@/components/interactions";
import { Footer } from "@/components/sections";
import { ConversionEvents } from "@/components/conversion-events";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: site.title, template: "%s — Veluee" },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: site.title },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={GeistSans.variable + " " + GeistMono.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const root=document.documentElement;root.dataset.theme=localStorage.getItem("veluee-theme")==="dark"?"dark":"light";if(localStorage.getItem("veluee-motion")==="off")root.dataset.motion="off"}catch{}`,
          }}
        />
      </head>
      <body id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="page-shell">
          <Header />
          {children}
          <Footer />
        </div>
        <ConversionEvents />
      </body>
    </html>
  );
}
