import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { SITE_URL } from "@/lib/site";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "BAY53 ERP - AI-Powered ERP Solution for Small & Medium Enterprises",
  description: "Transform your business with BAY53 ERP - a comprehensive AI-powered ERP solution designed for SMEs. Streamline operations, increase efficiency, and drive growth with our integrated platform. 14+ years of experience, 1000+ happy clients.",
  keywords: ["ERP software", "AI-powered ERP", "business management", "SME solutions", "enterprise resource planning", "BAY53", "business automation", "integrated ERP platform"],
  authors: [{ name: "BAY53" }],
  openGraph: {
    title: "BAY53 ERP - AI-Powered ERP Solution for SMEs",
    description: "Comprehensive AI-powered ERP solution designed for Small and Medium Enterprises. Streamline operations, increase efficiency, and drive growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Shared initialization for Google Analytics and Tag Manager */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PKEZP09C57');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PKEZP09C57"
          strategy="afterInteractive"
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-N3BRH9MT"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased">
        <QueryProvider>
          <RecaptchaProvider>
            {children}
            <Toaster position="top-right" richColors />
          </RecaptchaProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
