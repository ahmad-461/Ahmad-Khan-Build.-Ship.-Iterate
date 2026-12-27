import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmad-khan-build-ship-iterate-xi.vercel.app"),
  title: "Muhammad Ahmad Khan — Full-Stack Developer & CS Student",
  description: "Computer Science student building AI-powered full-stack web tools. View live projects and get in touch.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Muhammad Ahmad Khan — Full-Stack Developer & CS Student",
    description: "Computer Science student building AI-powered full-stack web tools. View live projects and get in touch.",
    url: "https://ahmad-khan-build-ship-iterate-xi.vercel.app",
    siteName: "Muhammad Ahmad Khan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Muhammad Ahmad Khan — Full-Stack Developer & CS Student",
    description: "Computer Science student building AI-powered full-stack web tools. View live projects and get in touch.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
