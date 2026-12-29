import type { Metadata } from "next";
import { Cormorant_Garamond, Courier_Prime, DM_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./motion.css";
import { LotusScroll } from "@/components/LotusScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Enamored Tales — Wedding Films and Photography",
    template: "%s — Enamored Tales",
  },
  description:
    "Capturing your most cherished moments. Bespoke wedding films and documentary photography by Enamored Tales Photo & Films.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${courier.variable}`}
    >
      <body className="min-h-screen flex flex-col paper-surface text-[#1e2918]">
        <Preloader />
        <LotusScroll />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
