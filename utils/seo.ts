// utils/seo.ts
import { Metadata } from "next";

export type SEOParams = {
  title: string;
  description: string;
  keywords?: string[];
  url: string;
  fallbackImage?: string;
  projects?: { image?: string; data?: { title?: string } }[]; // ✅ optional fields
};

export function generatePageMetadata({
  title,
  description,
  keywords,
  url,
  fallbackImage,
  projects = [],
}: SEOParams): Metadata {
  const firstWithImage = projects.find((p) => p.image);

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: "Favour Dumkwu Portfolio",
      images: [
        {
          url: firstWithImage?.image || fallbackImage || "/default-og.png",
          width: 1200,
          height: 630,
          alt: firstWithImage?.data?.title || title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [firstWithImage?.image || fallbackImage || "/default-og.png"],
    },
  };
}
