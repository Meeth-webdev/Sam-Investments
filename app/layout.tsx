import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from '@/component/Navbar'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sam Investments",
  description: "SAM Investment — financial advisory in Borivali, Mumbai. Mutual funds, SIP planning, retirement and wealth management, with SIP, lumpsum and FD vs mutual fund calculators.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#04142C] antialiased selection:bg-[#E5B546] selection:text-[#04142C] overflow-x-clip">
        {/* Sticky Navigation Bar stays pinned at top-0 across all sections */}
        <Navbar />

        {/* Main Page Sections */}
        <main className="relative flex flex-col w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
