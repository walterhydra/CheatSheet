import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource-variable/inter";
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
    "Academic practical code directory where students can browse subjects, view formatted programming code, and copy it in one tap.",
};

function NavbarFallback() {
  return <header className="sticky top-0 z-40 h-16 border-b border-[#E2E8F0] bg-white" />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#F5F6F8] text-[#111827]">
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
