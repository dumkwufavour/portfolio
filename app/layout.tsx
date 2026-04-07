import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NotificationBanner from "@/app/components/NotificationBanner";
import RootLayoutClient from "./RootLayoutClient";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import StructuredData from "./components/(pages)/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.favourdumkwu.com"),

  title: "Favour Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
  description:
    "Portfolio of Favour Isioma Dumkwu — Software Engineer, Data Scientist, and Cloud Engineer. Explore projects, skills, and insights in full-stack development, data science, and cloud computing.",

  keywords: [
    "Favour Dumkwu",
    "Software Engineer",
    "Data Scientist",
    "Cloud Engineer",
    "Full-Stack Developer",
    "Portfolio",
    "Machine Learning",
    "Data Visualization",
    "Cloud Infrastructure",
  ],

  authors: [
    {
      name: "Favour Isioma Dumkwu",
      url: "https://www.favourdumkwu.com",
    },
  ],

  creator: "Favour Isioma Dumkwu",

  icons: {
    icon: [
      {
        url: "/Favour.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  },

  openGraph: {
    title: "Favour Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
    description:
      "Explore the portfolio of Favour Isioma Dumkwu — projects, skills, and insights in software engineering, data science, and cloud computing.",
    url: "https://www.favourdumkwu.com/",
    siteName: "Favour Dumkwu Portfolio",
    images: [
      {
        url: "https://www.favourdumkwu.com/Favour.ico",
        width: 1200,
        height: 630,
        alt: "Favour Dumkwu Portfolio Preview",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Favour Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
    description:
      "Explore projects and experience from Favour Dumkwu — Software Engineer, Data Scientist & Cloud Engineer.",
    creator: "@dumkwu_favour",
    images: ["https://www.favourdumkwu.com/Favour.ico"],
  },

  verification: {
    google: "yF5ERY4W9y474e-mRaIon0qk7QEljjBDZVWNIMzFqNE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <RootLayoutClient>
          <StructuredData />
          <NotificationBanner />
          {children}

          {/* Google Analytics */}
          {process.env.NEXT_PUBLIC_GA_ID && (
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
          )}

          {/* Vercel Analytics */}
          <Analytics />
        </RootLayoutClient>
      </body>
    </html>
  );
}
