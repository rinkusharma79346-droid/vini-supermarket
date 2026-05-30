import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vini Supermarket — A.P. Colony, Gaya",
  description: "Premium grocery & departmental store in A.P. Colony, Gaya. Fresh produce, dairy, snacks, organic essentials — delivered fast.",
  keywords: ["Vini Supermarket", "Gaya", "grocery", "A.P. Colony", "online grocery"],
  authors: [{ name: "Vini Supermarket" }],
  icons: { icon: "https://em-content.zobj.net/source/apple/391/shopping-cart_1f6d2.png" },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#DC2626",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
