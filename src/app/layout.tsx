import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./motion.css";
import "./editorial.css";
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
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=boska@400,500&amp;display=swap" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&amp;display=swap" />
      </head>
      <body className="min-h-screen flex flex-col paper-surface text-[#1e2918]">
        <Script id="photo-interactions" strategy="beforeInteractive">
          {`
            (() => {
              // Delegate so newly opened viewers and client-side routes are covered.
              function preventSave(event) {
                const target = event.target;
                if (!(target instanceof Element)) return;
                if (target.closest('img, video[poster], [role="img"], a:has(img), button:has(img)') ||
                    target.matches('.studio-footer')) {
                  event.preventDefault();
                }
              }
              document.addEventListener('contextmenu', preventSave, true);
              document.addEventListener('dragstart', preventSave, true);
            })();
          `}
        </Script>
        <Preloader />
        <LotusScroll />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
