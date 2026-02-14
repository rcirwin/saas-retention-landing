import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SaaS Retention Improvement Review | Evidence-Based Product Roadmap for Bootstrapped Founders",
  description:
    "Replace founder intuition and signal chaos with evidence-based product decisions and a retention-backed roadmap in 8 to 12 weeks. For bootstrapped SaaS founders at $500K to $5M ARR.",
  keywords: [
    "SaaS retention",
    "product roadmap",
    "bootstrapped SaaS",
    "retention improvement",
    "product strategy",
    "SaaS consulting",
    "product management",
    "churn reduction",
  ],
  authors: [{ name: "SaaS Retention Review" }],
  openGraph: {
    title: "SaaS Retention Improvement Review",
    description:
      "Evidence-based product roadmap for bootstrapped SaaS founders. Replace gut-feel decisions with data-driven clarity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Retention Improvement Review",
    description:
      "Evidence-based product roadmap for bootstrapped SaaS founders. Replace gut-feel decisions with data-driven clarity.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
