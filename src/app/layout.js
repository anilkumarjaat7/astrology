import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title:
    "Free Online Kundli Generator | Vedic Astrology & Horoscope - AstroVedic",
  description:
    "Generate accurate birth chart instantly with detailed Vedic astrology predictions. Free daily horoscope, Kundli matching, Panchang, and personalized astrological insights.",
  keywords:
    "kundli, horoscope, astrology, vedic astrology, birth chart, zodiac signs, kundli matching, panchang, daily horoscope",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
