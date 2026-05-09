import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { ConvexClientProvider } from "./convex-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "CreditBridge",
  description: "Explainable credit-transfer recommendations for exchange students and universities."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;450;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ConvexClientProvider>
          <Navigation />
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  );
}
