import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://soulsync.in"),
  title: "Soul Sync | Premium Domain for Sale",
  description: "Soul Sync - The perfect domain for your next dating platform or connection app. Contact us for inquiries.",
  keywords: ["dating", "domain for sale", "soul sync", "dating platform", "premium domain", "app development"],
  openGraph: {
    title: "Soul Sync | Premium Domain for Sale",
    description: "The perfect domain for your next dating platform. Available now.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
