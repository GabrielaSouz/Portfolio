import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from '@next/third-parties/google'


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Gabi de Souza - Front-End Developer",
  description: "A modern, responsive portfolio website showcasing my work as a Front-End Developer. Specialized in Next.js, React, and TypeScript.",
  openGraph: {
    title: "Gabi de Souza - Front-End Developer",
    description: "A modern, responsive portfolio website showcasing my work as a Front-End Developer. Specialized in Next.js, React, and TypeScript.",
    url: "https://gabrielasouz.vercel.app",
    siteName: "Gabi de Souza Portfolio",
    images: [
      {
        url: "/social.png",
        width: 1200,
        height: 630,
        alt: "Gabi de Souza - Front-End Developer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabi de Souza - Front-End Developer",
    description: "A modern, responsive portfolio website showcasing my work as a Front-End Developer. Specialized in Next.js, React, and TypeScript.",
    images: ["/social.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>


      <GoogleAnalytics
        gaId="G-Y99HS77QPH"
      />
    </html>
  );
}
