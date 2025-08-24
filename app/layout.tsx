import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RootLayoutClient from "./RootLayoutClient";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from '@next/third-parties/google';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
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
    "Cloud Infrastructure"
  ],
  authors: [{ name: "Favour Isioma Dumkwu", url: "https://favourdumkwu.vercel.app" }],
  creator: "Favour Isioma Dumkwu",
  icons: {
    icon: [{ url: "/Favour.ico", sizes: "any", type: "image/x-icon" }],
  },
  openGraph: {
    title: "Favour Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
    description:
      "Explore the portfolio of Favour Isioma Dumkwu — projects, skills, and insights in software engineering, data science, and cloud computing.",
    url: "https://favourdumkwu.vercel.app/",
    siteName: "Favour Dumkwu Portfolio",
    images: [
      {
        url: "/Favour.png",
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
    images: ["/Favour.png"],
  },
  verification: {
    google: "yF5ERY4W9y474e-mRaIon0qk7QEljjBDZVWNIMzFqNE", // keep your actual code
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      ><link rel="icon" href="/Favour.ico" sizes="any" className="rounded-lg" />
        <RootLayoutClient>
          {children}
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
          <Analytics />
        </RootLayoutClient>
      </body>
    </html>
  );
}
