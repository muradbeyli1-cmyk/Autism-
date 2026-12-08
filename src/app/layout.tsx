import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Autism+ | Xüsusi qayğıya ehtiyacı olan uşaqlar üçün tətbiq",
  description:
    "Autism+ — ünsiyyət lövhəsi, söz kartları, vizual cədvəl, hisslər, sakit künc və sosial hekayələrlə xüsusi qayğıya ehtiyacı olan uşaqlara dəstək.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az">
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
