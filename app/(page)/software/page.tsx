// app/software/page.tsx
import type { Metadata } from "next";
import SoftwarePage from "../../components/(pages)/SoftwarePage";
import { backendProjects, frontendProjects } from "@/utils/projectcard";
import { generatePageMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "Software Projects | My Portfolio",
    description:
      "Explore my backend and frontend projects, from automation tools to beautiful websites - showcasing skills in Next.js, Node.js, and more.",
    keywords: [
      "Favour Dumkwu",
      "Software Engineer",
      "Next.js Developer",
      "TypeScript Developer",
      "Node.js",
      "Python",
      "Tailwind CSS",
      "Full-Stack Developer",
      "Portfolio",
    ],
    url: "https://favourdumkwu.vercel.app/software",
    fallbackImage: "/Favour.png",
    projects: [...backendProjects, ...frontendProjects],
  });
}

export default function Page() {
  return (
    <main>
      <SoftwarePage />
    </main>
  );
}
