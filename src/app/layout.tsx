import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Noon — Four ways we help teams move from problem to working software",
  description:
    "Noon covers four primary needs: building new software, upgrading what already exists, supporting the technology operation, and auditing the business technology stack before decisions are made.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="bg-[#000000] text-[#e8edf7] font-sans">{children}</body>
    </html>
  );
}
