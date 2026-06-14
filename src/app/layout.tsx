// layout.tsx
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import QueryProvider from "./providers/QueryProvider";
import { Toaster } from "sonner";
import {
  ClerkProvider,
} from "@clerk/nextjs";
import { Suspense } from "react";
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["cyrillic-ext"],
});

export const metadata: Metadata = {
  title: "Салон цаг бүртгэл",
  description: "Цаг бүртгэл",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider>
        <body className={`${nunito.variable} antialiased`}>
          <QueryProvider>
          <Suspense>
            {children}
            </Suspense>
          </QueryProvider>
          <Toaster />
        </body>
      </ClerkProvider>
    </html>
  );
}
