import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AuthSessionProvider from "./components/SessionProvider";
import AuthSync from "./components/AuthSync";
import I18nProvider from "../components/I18nProvider";
import CartSidebar from "../components/CartSidebar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PIMJO - Premium Electronics Store",
  description: "Discover the latest electronics, smartphones, smartwatches, and home security devices at PIMJO. Flash sale live with 30% off everything!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthSessionProvider>
          <AuthSync />
          <I18nProvider>
            {children}
            <CartSidebar />
          </I18nProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
