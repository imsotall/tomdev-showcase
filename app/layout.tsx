import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://showcase.tomdev.intheclouds.digital"),
  title: {
    template: "%s | TomDev",
    default: "TomDev - In The Clouds",
  },
  description: "AI-powered document generation and orchestration platform that transforms your workflow with intelligent automation.",
  keywords: ["AI", "document generation", "orchestration", "automation", "cloud", "workflow", "TomDev", "In The Clouds"],
  authors: [{ name: "TomDev" }],
  creator: "TomDev",
  publisher: "In The Clouds",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://showcase.tomdev.intheclouds.digital",
    title: "TomDev - In The Clouds",
    description: "AI-powered document generation and orchestration platform",
    siteName: "TomDev",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "TomDev - In The Clouds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TomDev - In The Clouds",
    description: "AI-powered document generation and orchestration platform",
    site: "@tomdev",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
