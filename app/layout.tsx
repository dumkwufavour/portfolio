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
  title: "Favour Isioma Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
  description:
    "Explore the professional portfolio of Favour Isioma Dumkwu - a results-driven Software Engineer, Data Scientist, and Cloud Engineer. Discover projects, technical skills, and insights across full-stack development, data science, and cloud engineering.",
  keywords: [
    "Favour Dumkwu",
    "Isioma Favour",
    "Favour Isioma Dumkwu",
    "Software Engineer",
    "Data Scientist",
    "Cloud Engineer",
    "Portfolio",
    "Next.js Developer",
    "Tailwind CSS",
    "Framer Motion",
    "Data Science",
    "Full-Stack Developer",
    "Nigerian Developer",
    "Web Developer",
    "Cloud Infrastructure",
    "Automation",
    "Mechatronics Engineer",
    "Embedded Systems",
    "Machine Learning",
    "Data Visualization",
    "API Development",
    "Backend Development",
    "Frontend Development",
    "Web Applications",
    "Software Development",
    "Data Engineering",
    "Data Pipelines",
    "Data Analysis",
    "Data Science Projects",
    "Cloud Solutions",
    "Cloud Architecture",
    "Cloud Computing",
    "Cloud Infrastructure",
    "Cloud Services",
    "Cloud Deployment",
    "Cloud Security",
    "Cloud Applications",
    "Cloud Development",
    "Cloud Engineering",
    "Cloud Technologies",
    "Cloud Platforms",
    "Cloud Solutions Architect",
    "Cloud DevOps",
    "Cloud Automation",
    "Cloud Native",
    "Cloud Native Applications",
    "Cloud Native Development",
    "Cloud Native Engineering",
    "Cloud Native Solutions",
    "Cloud Native Technologies",
    "Cloud Native Architectures",
    "Cloud Native Platforms",
    "Cloud Native Services",
    "Cloud Native Security",
    "Cloud Native Deployment",
    "Cloud Native Applications Development",
    "Cloud Native Applications Engineering",
    "Cloud Native Applications Solutions",
    "Cloud Native Applications Technologies",
    "Cloud Native Applications Architectures",
    "Cloud Native Applications Platforms",
    "Cloud Native Applications Services",
    "Cloud Native Applications Security",
    "Cloud Native Applications Deployment",
    "Cloud Native Applications Automation",
    "Software engineering",
    "Data analysis",
    "Cloud engineering",
    "Full-stack development",
    "Web development",
    "Data science",
  ],
  authors: [{ name: "Favour Isioma Dumkwu", url: "https://favourdumkwu.vercel.app" }],
  creator: "Favour Isioma Dumkwu",
  icons: {
    icon: [
      { url: "/Favour.ico", sizes: "any", type: "image/x-icon" },
    ],
  },
  openGraph: {
    title: "Favour Isioma Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
    description:
      "Professional portfolio of Favour Isioma Dumkwu - showcasing Software Engineering, Data Science, Cloud Engineering and more.",
    url: "https://favourdumkwu.vercel.app/",
    siteName: "Favour Isioma Dumkwu Portfolio",
    images: [
      {
        url: "/Favour.png", // Make sure this image exists in your public folder
        width: 1200,
        height: 630,
        alt: "Favour Isioma Dumkwu Portfolio Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Favour Isioma Dumkwu | Software Engineer, Data Scientist & Cloud Engineer",
    description:
      "Explore the projects and experience of Favour Isioma Dumkwu — Software Engineer, Data Scientist, and Cloud Engineer.",
    creator: "@dumkwu_favour", // Optional: add your Twitter handle
    images: [
      {
        url: "/Favour.png", // Make sure this image exists in your public folder
        width: 1200,
        height: 630,
        alt: "Favour Isioma Dumkwu Portfolio Preview",
      },
    ],
  },
  verification: {
    google: "yF5ERY4W9y474e-mRaIon0qk7QEljjBDZVWNIMzFqNE" // paste your code here
  }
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
      ><RootLayoutClient>
          {children}
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
          <Analytics />
        </RootLayoutClient>
      </body>
    </html>
  );
}
