import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ClientSideRouter } from "@/components/ClientSideRouter";
import { PWAInstaller } from "@/components/PWAInstaller";
import { HydrationMarker } from "@/components/HydrationMarker";
import { DevUserSwitcher } from "@/components/DevUserSwitcher";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://www.diktator.fn.flaatten.org",
  ),
  title: "Diktator - Spelling Practice for Kids",
  description: "A fun spelling practice app for children",
  applicationName: "Diktator",
  manifest: "/manifest.json",
  authors: [{ name: "Diktator Team" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Diktator",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "mobile-web-app-capable": "yes",
    "msapplication-config": "/browserconfig.xml",
    "msapplication-TileColor": "#7DD3FC",
    "msapplication-tap-highlight": "no",
  },
  openGraph: {
    type: "website",
    siteName: "Diktator",
    title: "Diktator - Spelling Practice for Kids",
    description: "A fun spelling practice app for children",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Diktator Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Diktator - Spelling Practice for Kids",
    description: "A fun spelling practice app for children",
    images: ["/icon-512.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#7DD3FC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="no" className={lexend.variable}>
      <body
        className={`${lexend.className} flex flex-col min-h-screen bg-nordic-birch`}
        suppressHydrationWarning
      >
        <HydrationMarker />
        <LanguageProvider>
          <AuthProvider>
            <PWAInstaller />
            <ClientSideRouter />
            <Navigation />
            <main className="grow pb-8">{children}</main>
            <Footer />
            <DevUserSwitcher />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
