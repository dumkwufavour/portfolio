// lib/buildContext.ts
async function fetchJSON(url: string) {
  const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return await res.json();
}

export async function buildContext() {
  let cvContext = "CV data not available.";
  let githubContext = "GitHub data not available.";

  try {
    const cv = await fetchJSON(`${process.env.website_url}/cv.json`); // Update to your actual URL

    cvContext = `
Personal Statement:
${cv.personal_statement}

Recent Experience:
${cv.experience
        .slice(0, 3) // Only most recent 3 roles to save tokens
        .map((exp: any) => `
- ${exp.role} at ${exp.company} (${exp.dates})
  Achievements: ${exp.achievements.join(" | ")}
  `)
        .join("\n")}

Skills:
${cv.skills.join(", ")}

Education & Certifications:
${cv.education.map((e: any) => `${e.degree} - ${e.school} (${e.year})`).join(" | ")}
${cv.certifications.join(" | ")}

Contact:
Email: ${cv.email} | Website: ${cv.website}
        `.trim();
  } catch (error) {
    console.error("Error fetching CV:", error);
  }

  try {
    const githubUsername = "your-github-username"; // REPLACE WITH YOUR ACTUAL GITHUB USERNAME
    const user = await fetchJSON(`https://api.github.com/users/${githubUsername}`);
    const repos = await fetchJSON(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=10`);

    const topRepos = repos
      .slice(0, 6)
      .map((repo: any) => `- ${repo.name}: ${repo.description || "No description"} (⭐ ${repo.stargazers_count}, Language: ${repo.language || "N/A"})`)
      .join("\n");

    githubContext = `
GitHub: @${githubUsername}
Followers: ${user.followers} | Public Repos: ${user.public_repos}
Bio: ${user.bio || "N/A"}

Top Recent Repos:
${topRepos}
        `.trim();
  } catch (error) {
    console.error("Error fetching GitHub:", error);
  }

  // Placeholder for projects — add when your site has /projects.json
  const projectsContext = `
Projects & Dashboards:
Check out my interactive dashboards at https://favourdumkwu.com/data/dashboards
(Once live projects are added to the site, detailed descriptions will appear here.)
    `.trim();

  return `
${cvContext}

${projectsContext}

${githubContext}
    `.trim();
}