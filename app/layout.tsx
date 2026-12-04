import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Magnum Global Trading | Moving the World's Wardrobe",
  description:
    "Magnum Global supplies used clothing, shoes, linens and household goods from the top suppliers in Canada and the USA to wholesale buyers worldwide.",
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
