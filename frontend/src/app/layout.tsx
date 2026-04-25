import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nataraja Sweets | Pioneers in Hard-Boiled Confectionery",
  description: "Nataraja Sweets — manufacturing premium hard-boiled candies and traditional Tamil Nadu sweets since 1989.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <header className="w-full py-4 px-8 border-b border-brand-gold/30 flex justify-between items-center bg-brand-cream sticky top-0 z-50">
          <Link
            href="/"
            className="font-serif text-2xl font-bold text-brand-maroon hover:text-brand-cocoa transition-colors"
            aria-label="Nataraja Sweets — Home"
          >
            Nataraja Sweets
          </Link>
          <nav className="space-x-8 text-brand-cocoa font-medium hidden md:block">
            <Link href="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <Link href="/about" className="hover:text-brand-gold transition-colors">About Us</Link>
            <Link href="/products" className="hover:text-brand-gold transition-colors">Products</Link>
            <Link href="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link>
          </nav>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="w-full bg-brand-cocoa text-brand-cream py-10 px-8 mt-16">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="font-serif text-xl font-bold text-brand-gold hover:text-white transition-colors">
              Nataraja Sweets
            </Link>
            <p className="text-sm opacity-70 text-center">
              &copy; {new Date().getFullYear()} Nataraja Sweets. Crafted in Tamil Nadu since 1989.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
