import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SuperTrend Recovery - Advanced Trading Indicator | InfinityAlgo Academy",
  description: "Professional SuperTrend Recovery indicator with dynamic recovery mechanism for TradingView. Reduce false signals and improve your trading outcomes.",
  keywords: ["SuperTrend", "Trading Indicator", "TradingView", "PineScript", "Technical Analysis", "Trend Following", "InfinityAlgo Academy"],
  authors: [{ name: "InfinityAlgo Academy" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "SuperTrend Recovery - Advanced Trading Indicator",
    description: "Professional trading indicator with dynamic recovery mechanism",
    url: "https://github.com/rayanreo04-ui/SuperTrend-Recovery-byrayan",
    siteName: "InfinityAlgo Academy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SuperTrend Recovery - Advanced Trading Indicator",
    description: "Professional trading indicator with dynamic recovery mechanism",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cairo.variable} antialiased bg-white text-slate-900 font-sans`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Toaster />
      </body>
    </html>
  );
}
