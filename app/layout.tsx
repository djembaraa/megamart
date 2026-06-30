import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MegaMart - Worldwide",
  description: "E-Commerce Pentest Lab",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50/50`}>
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-8 space-y-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
