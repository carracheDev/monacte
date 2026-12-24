import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { DemoBanner } from "@/components/demo-banner";
import { SiteFooter } from "@/components/site-footer";
import { ToastProvider } from "@/components/toast-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "MonActe — Projet de démonstration",
  description: "Démonstration fictive d’une démarche en ligne",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.variable} flex min-h-screen flex-col antialiased`}>
        <ToastProvider>
          <DemoBanner />
          {children}
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
