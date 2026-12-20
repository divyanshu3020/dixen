import type { Metadata } from "next";
import { Geist, Geist_Mono, Comforter_Brush } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const comforter = Comforter_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-comforter",
  display: "swap",
});

const docallisme = localFont({
  src: "../public/fonts/DOCALLISME ON STREET.ttf",
  variable: "--font-docallisme",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Divyanshu Singh | Designer & Developer",
  description:
    "Portfolio of Divyanshu Singh, a Full Stack Developer and UI/UX Designer building fast, clean, interactive web experiences with Next.js, React, and Tailwind CSS.",
  keywords: [
    "Divyanshu Singh",
    "Portfolio",
    "Full Stack Developer",
    "UI/UX Designer",
    "Next.js",
    "React Developer",
  ],
  authors: [{ name: "Divyanshu Singh" }],
  openGraph: {
    title: "Divyanshu Singh | Designer & Developer",
    description:
      "Full Stack Developer and UI/UX Designer building fast, clean, interactive web experiences.",
    url: "https://divyanshu.dev",
    siteName: "Divyanshu Singh Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divyanshu Singh | Designer & Developer",
    description:
      "Full Stack Developer and UI/UX Designer building fast, clean, interactive web experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${comforter.variable} ${docallisme.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
