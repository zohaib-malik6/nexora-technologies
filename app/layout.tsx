import type { Metadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "NEXORA Technologies | Next-Gen Software & AI Solutions",
  description:
    "NEXORA Technologies builds scalable web apps, mobile applications, custom software, and AI integrations for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans bg-[#101827] text-white antialiased selection:bg-[#3B82F6]/30 selection:text-[#38BDF8]"
      >

        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}