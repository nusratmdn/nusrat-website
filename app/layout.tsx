
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nusratmdn.netlify.app"),
  title: "Nusrat Mohiuddin",
  description: "Building the Future with AI & Robotics",

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  openGraph: {
    title: "Nusrat Mohiuddin",
    description: "Building the Future with AI & Robotics",
    url: "https://nusratmdn.netlify.app",
    siteName: "Nusrat Mohiuddin",
    images: [
      {
        url: "/icon.png",
        width: 1254,
        height: 1254,
        alt: "Nusrat Mohiuddin Logo",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nusrat Mohiuddin",
    description: "Building the Future with AI & Robotics",
    images: ["/icon.png"],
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
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
