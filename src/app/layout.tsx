import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Soundford | Premium British & European Audio",
  description: "A curated showcase of the world's finest high-end audio equipment, featuring Dali, Cambridge Audio, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        <Header />
        <main className="page-main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
