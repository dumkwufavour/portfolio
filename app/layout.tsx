import type { Metadata } from "next";
import React, { Suspense } from 'react';
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import Loading from "./components/Loading";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Favourite",
  description: "Favour Isioma Dumkwu's personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-primary`}>
        {/* <Suspense fallback={<Loading />}> */}
          <Navbar />
          {children}
          <Footer />
        {/* </Suspense> */}
      </body>
    </html>
  );
}
