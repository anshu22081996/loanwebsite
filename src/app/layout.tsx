import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import "./demo2.css";
import {
  absoluteUrl,
  brandName,
  ogImagePath,
  seoDescription,
  seoTitle,
  serviceNames,
  siteUrl,
} from "./seo";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: `%s | ${brandName}`,
  },
  description: seoDescription,
  keywords: [
    "home loan Gurgaon",
    "housing finance Gurgaon",
    "loan against property Gurgaon",
    "business loan Gurgaon",
    "personal loan Gurgaon",
    "vehicle loan Gurgaon",
    "loan consultant Gurgaon",
    ...serviceNames,
  ],
  applicationName: brandName,
  authors: [{ name: brandName }],
  creator: brandName,
  publisher: brandName,
  category: "Finance",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: brandName,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: `${brandName} home loan and housing finance services in Gurgaon`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [absoluteUrl(ogImagePath)],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Wix+Madefor+Display:wght@400..800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="/demo-template/assets/vendors/bootstrap/css/bootstrap.min.css"
        />
        <link rel="stylesheet" href="/demo-template/assets/vendors/slick/slick.css" />
        <link
          rel="stylesheet"
          href="/demo-template/assets/vendors/animation/animate.min.css"
        />
        <link
          rel="stylesheet"
          href="/demo-template/assets/vendors/font-awesome/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="/demo-template/assets/vendors/icon/font/flaticon_loan.css"
        />
        <link rel="stylesheet" href="/demo-template/assets/css/style.css" />
        <link rel="stylesheet" href="/demo-template/assets/css/responsive.css" />
        {children}
      </body>
    </html>
  );
}
