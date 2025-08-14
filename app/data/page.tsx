// app/data/page.tsx
import type { Metadata } from "next";
import DataPage from "../components/DataPage";
import { dataProjects } from "@/utils/datacards";
import { generatePageMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Data Analysis & Data Science Projects | Favour Dumkwu",
    description:
      "Explore my data analysis and data science portfolio featuring Python automation, SQL dashboards, and visualization projects that transform raw data into insights.",
    keywords: [
      "Data Analysis",
      "Data Science",
      "Python",
      "SQL",
      "Power BI",
      "Looker Studio",
      "Data Visualization",
      "Data Engineering",
    ],
    url: "https://favourdumkwu.vercel.app/data",
    fallbackImage: "https://favourdumkwu.vercel.app/og-data-page.png",
    projects: dataProjects.map(project => ({
      data: { title: project.title },
    })),
  });
}

export default function Page() {
  return (
    <main>
      <DataPage />
    </main>
  );
}
