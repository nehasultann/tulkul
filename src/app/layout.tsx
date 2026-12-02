import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import CartToast from "@/components/CartToast";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import IconDefs from "@/components/icons/IconDefs";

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

export const metadata: Metadata = {
  title: "Tul Kul — 100% Pure Kashmiri",
  description:
    "Tul Kul — the whole harvest, from one valley. Hand-picked almonds, walnuts, apricots, berries, saffron, honey, chillies and teas from the orchards of Kashmir.",
  icons: {
    icon: "/images/logo-badge.png",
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
