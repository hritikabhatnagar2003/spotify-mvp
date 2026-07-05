import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-circular",
});

export const metadata: Metadata = {
  title: "Spotify — Coding Focus",
  description: "A Spotify-inspired web player with DJ Steer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-circular antialiased`}>
        {children}
      </body>
    </html>
  );
}
