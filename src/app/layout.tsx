import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://idc.psyverse.fun"),
  title: "China Third-Party IDC Operators · Ranked | 中国第三方IDC运营商排行榜",
  description:
    "29 carrier-neutral data center operators serving China — GDS, VNET, ChinData, Sinnet, AtHub, Aofei and more. Scored on capacity, footprint, and HQ city. Bilingual EN/中文.",
  keywords: ["China IDC", "data center", "GDS", "VNET", "ChinData", "Sinnet", "AtHub", "carrier neutral", "中国IDC", "数据中心", "万国数据", "世纪互联", "秦淮数据"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "China Third-Party IDC Operators · Ranked" }],
    title: "China Third-Party IDC Operators · Ranked",
    description: "29 carrier-neutral data center operators serving China, scored on capacity and footprint. GDS, VNET, ChinData and more.",
    url: "https://idc.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "China Third-Party IDC Operators · Ranked",
    description: "29 third-party IDC operators in China — GDS, VNET, ChinData, AtHub and more. Bilingual EN/中文.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0b1c2c" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
