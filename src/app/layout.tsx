import type { Metadata } from "next";
import { Bricolage_Grotesque, Host_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deducto - Dead-Simple Expense Tracking & Schedule C Optimization",
  description: "The dead-simple personal and freelance expense tracker that maps directly to IRS Schedule C tax lines. WhatsApp-first logging, real-time dashboard, and instant exports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
