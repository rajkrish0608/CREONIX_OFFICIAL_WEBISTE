import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import dynamic from "next/dynamic";
import Footer from "@/components/sections/Footer";

const FlowingMenu = dynamic(() => import("@/components/effects/FlowingMenu"), { ssr: false });
const SplashCursor = dynamic(() => import("@/components/cursor/SplashCursor"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/effects/ScrollProgress"), { ssr: false });

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Creonix Technologies — The Future of Learning",
  description:
    "Empowering school students (Class 1-12) with hands-on education in AR/VR, Robotics, and Artificial Intelligence. Experience the next generation of EdTech.",
  keywords: [
    "edtech",
    "robotics for kids",
    "AR/VR education",
    "AI for students",
    "Creonix Technologies",
    "STEM education India",
    "coding for kids",
    "school robotics program",
  ],
  openGraph: {
    title: "Creonix Technologies — Make learning feel alive",
    description:
      "The most advanced tech curriculum for schools and students. AR/VR, Robotics, AI — Class 1 to 12.",
    type: "website",
    siteName: "Creonix Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creonix Technologies — The Future of Learning",
    description:
      "The most advanced tech curriculum for schools and students. AR/VR, Robotics, AI — Class 1 to 12.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-void text-ink-1 selection:bg-signal/30 selection:text-signal overflow-x-hidden`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] px-4 py-2 bg-signal text-void font-bold rounded-lg"
        >
          Skip to content
        </a>
        <SplashCursor />
        <ScrollProgress />
        <FlowingMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
}
