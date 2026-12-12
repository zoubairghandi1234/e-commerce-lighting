import type { Metadata } from "next";
import { Playfair_Display, Raleway, Source_Code_Pro } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WishlistProvider } from "@/components/products/WishlistProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-source-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.coralbaylighting.ma"),
  title: {
    default: "Coral Bay Lighting — Lustres, suspensions et appliques design au Maroc",
    template: "%s | Coral Bay Lighting",
  },
  description:
    "Maison marocaine d'éclairage architectural et décoratif. Lustres, suspensions, appliques et lampadaires design. Showroom à Casablanca, livraison partout au Maroc.",
  keywords: [
    "lustres Maroc",
    "suspensions design Casablanca",
    "appliques murales",
    "lampadaires",
    "éclairage architectural",
    "Coral Bay Lighting",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "Coral Bay Lighting",
    title: "Coral Bay Lighting — Luminaires design au Maroc",
    description:
      "Lustres, suspensions et appliques design. Showroom à Casablanca, livraison partout au Maroc.",
    images: ["/images/products/real/suspension-sculpturale-laiton-studio.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body
        className={`${playfair.variable} ${raleway.variable} ${sourceCode.variable} flex min-h-screen flex-col bg-surface font-body text-on-surface antialiased`}
      >
        <CartProvider>
          <WishlistProvider>
            <Header />
            <div className="flex flex-1 flex-col">{children}</div>
            <Footer />
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
