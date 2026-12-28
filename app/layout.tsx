import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nusratmdn.netlify.app"),
  title: {
    default: "Nusrat Mohiuddin | Digital Portfolio",
    template: "%s | Nusrat Mohiuddin",
  },
  description:
    "The digital portfolio of Nusrat Mohiuddin — exploring artificial intelligence, robotics, software and innovation.",
  applicationName: "Nusrat Mohiuddin",
  openGraph: {
    title: "Nusrat Mohiuddin | Digital Portfolio",
    description:
      "Exploring artificial intelligence, robotics, software and innovation.",
    url: "https://nusratmdn.netlify.app",
    siteName: "Nusrat Mohiuddin",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Nusrat Mohiuddin | Digital Portfolio",
    description:
      "Exploring artificial intelligence, robotics, software and innovation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <ScrollProgress />
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
