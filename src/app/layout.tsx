import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ToastProvider } from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: {
    default: "Cheatsheet by walterhydra",
    template: "%s | Cheatsheet by walterhydra",
  },
  description:
    "Academic practical code archive where students can browse subjects, inspect syntax-highlighted programs, and copy complete scripts in one tap.",
};

function NavbarFallback() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E4E1DA] bg-[#F7F6F2]/85 backdrop-blur-md" />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#F7F6F2] text-[#121316] selection:bg-[#1D4ED8]/15 selection:text-[#1D4ED8]">
        <ToastProvider>
          <Suspense fallback={<NavbarFallback />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
