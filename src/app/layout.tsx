import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import CartToast from "@/components/CartToast";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import IconDefs from "@/components/icons/IconDefs";
import { SITE_URL } from "@/lib/contact";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const description =
  "Tul Kul — the whole harvest, from one valley. Hand-picked almonds, walnuts, apricots, berries, saffron, honey, chillies and teas from the orchards of Kashmir.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tul Kul — 100% Pure Kashmiri",
  description,
  icons: {
    icon: "/images/logo-badge.png",
  },
  // Link previews when the site is shared on WhatsApp, Instagram, etc.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Tul Kul",
    title: "Tul Kul — 100% Pure Kashmiri",
    description,
    locale: "en_IN",
    images: [{ url: "/images/real/pouches-valley.jpg", width: 1179, height: 841, alt: "Tul Kul pouches above a Kashmiri valley" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tul Kul — 100% Pure Kashmiri",
    description,
    images: ["/images/real/pouches-valley.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-outer text-[#3b2a1a]">
        {/* If scripts can't run, show content that would otherwise wait to fade in. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;translate:none!important;scale:none!important}.img-curtain{clip-path:none!important}`}</style>
        </noscript>
        <IconDefs />
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartToast />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
