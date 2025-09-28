import type { Metadata } from "next";
import { Shrikhand, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shrikhand", // CSS variable for headings
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // CSS variable for body text
});

export const metadata: Metadata = {
  title: "Naked By 9 - Official Website",
  description: "The official website for the psychedelic rock band Naked By 9. Find upcoming shows, music, merch, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${shrikhand.variable} ${montserrat.variable}`}>
      <body className={`font-sans flex flex-col min-h-screen`}> {/* Use montserrat as default sans font */}
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
