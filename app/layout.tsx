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
      <body>
        <ConvexClientProvider>
          <Navigation />
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  );
}
