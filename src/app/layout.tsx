
"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { BottomNav } from "@/components/layout/BottomNav";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fcfcfd]`}
      >
        <SessionProvider>
          {!isLoginPage && <Navbar />}
          <div className={cn(isLoginPage ? "" : "pb-24 lg:pb-0")}>
            {children}
          </div>
          {!isLoginPage && <BottomNav />}
        </SessionProvider>
      </body>
    </html>
  );
}
