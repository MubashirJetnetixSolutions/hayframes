import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HeyFramesProvider } from "@/components/HeyFramesProvider";
import { AppShell } from "@/components/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hey Frames — Studio Operations & Frame Management",
  description:
    "Pixel-crafted studio management platform for Hey Frames orders, customers, inventory, batches, and team operations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <HeyFramesProvider>
          <Suspense fallback={<div className="hf-canvas min-h-screen w-full" />}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </HeyFramesProvider>
      </body>
    </html>
  );
}
