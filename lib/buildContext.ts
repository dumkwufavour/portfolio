// lib/buildContext.ts
async function fetchJSON(url: string) {
  const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return await res.json();
}

export async function buildContext() {
  let cvContext = "CV data not available.";
  let githubContext = "GitHub data not available.";
  let projectsContext = "Projects data not available.";

  try {
    const cv = await fetchJSON(`${process.env.website_url}/cv.json`);

    cvContext = `
Personal Statement:
${cv.personal_statement}

Recent Experience:
${cv.experience
        .slice(0, 3)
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
    const githubUsername = "dumkwufavour";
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

  // Dynamic projects from projects.json
  try {
    const projects = await fetchJSON(`${process.env.website_url}/projects.json`);

    const backendList = projects.backendProjects
      .map((p: any) => `• ${p.title}\n  ${p.description} (GitHub: ${p.github || "Private"})`)
      .join("\n\n");

    const frontendList = projects.frontendProjects
      .map((p: any) => `• ${p.title}\n  ${p.description} (Live: ${p.website || "In Development"})`)
      .join("\n\n");

    projectsContext = `
Projects:

Backend / API Projects:
${backendList}

Frontend / Full-Stack Projects:
${frontendList}

Interactive Data Dashboards:
Explore my collection of analytical dashboards at https://favourdumkwu.com/data/dashboards

More details and case studies available on the portfolio site.
    `.trim();
  } catch (error) {
    console.error("Error fetching projects:", error);
    // Fallback to minimal mention if file not yet deployed
    projectsContext = `
Projects & Dashboards:
Check out live projects like BeHonest.site[](https://behonest.site) and data dashboards at https://favourdumkwu.com/data/dashboards
Full project details coming soon on the portfolio.
    `;
  }

  return `
${cvContext}

${projectsContext}

${githubContext}
  `.trim();
}