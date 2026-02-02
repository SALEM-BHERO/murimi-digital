import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MobileNav } from "@/components/layout/mobile-nav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Murimi Digital | Zimbabwean Agritech",
  description: "Empowering Zimbabwean farmers with AI-powered crop management.",
  manifest: "/manifest.json",
};

import { LanguageProvider } from "@/lib/contexts/language-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-secondary/30 pb-24`}>
        <LanguageProvider>
          <main className="max-w-md mx-auto min-h-screen bg-background shadow-2xl overflow-hidden relative">
            {children}
          </main>
          <MobileNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
