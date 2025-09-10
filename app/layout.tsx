import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://parklee.app'),
  title: "Parklee - Simple Parking Made Simple",
  description: "The simplest iOS app for saving parking locations. One tap to save, one tap to find. No accounts, no tracking, just parking.",
  keywords: "parking app, iOS, location saver, car finder, parking reminder",
  authors: [{ name: "Juan O'Clock" }],
  openGraph: {
    title: "Parklee - Simple Parking Made Simple",
    description: "The simplest iOS app for saving parking locations. One tap to save, one tap to find.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
