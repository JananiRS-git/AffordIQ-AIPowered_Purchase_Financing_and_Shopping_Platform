import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "AffordIQ",
  description:
    "AI-powered purchase intelligence for product search, affordability, loan eligibility, and buy-now recommendations."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <div className="app-bg" />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}