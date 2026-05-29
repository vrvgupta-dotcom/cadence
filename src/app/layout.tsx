import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cadence",
    template: "%s — Cadence",
  },
  description: "What your working life reveals about who you actually are.",
  metadataBase: new URL("https://cadence.work"),
  openGraph: {
    siteName: "Cadence",
    title: "Cadence",
    description: "What your working life reveals about who you actually are.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cadence — What your working life reveals about who you actually are.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cadence",
    description: "What your working life reveals about who you actually are.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      {
        url: "/favicon/favicon-32.svg",
        sizes: "32x32",
        type: "image/svg+xml",
      },
      {
        url: "/favicon/favicon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
    ],
    apple: {
      url: "/favicon/favicon-192.svg",
      sizes: "192x192",
      type: "image/svg+xml",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>{children}</body>
    </html>
  );
}
