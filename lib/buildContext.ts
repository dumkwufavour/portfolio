// lib/buildContext.ts
async function fetchJSON(url: string) {
    const res = await fetch(url, { 
        next: { revalidate: 3600 } // Cache for 1 hour
    });
    
    if (!res.ok) {
        throw new Error(`Failed to fetch ${url}: ${res.status}`);
    }
    
    return await res.json();
}

export async function buildContext(): Promise<string> {
    let cvContext = "CV data not available.";
    let githubContext = "GitHub data not available.";
    let projectsContext = "Projects data not available.";

    // ==================== CV CONTEXT ====================
    try {
        const cv = await fetchJSON(`${process.env.website_url}/cv.json`);

        cvContext = `
About Favour Dumkwu:
${cv.personal_statement}

Professional Experience:
${cv.experience
            .slice(0, 3)
            .map((exp: any) => `
• ${exp.role} at ${exp.company} (${exp.dates})
  Key Achievements: ${exp.achievements.join(" • ")}
`).join("\n")}

Core Technical Skills:
${cv.skills.join(" • ")}

Education & Certifications:
${cv.education.map((e: any) => `${e.degree} — ${e.school} (${e.year})`).join("\n")}
${cv.certifications.length > 0 ? `Certifications: ${cv.certifications.join(" • ")}` : ""}

Contact:
Email: ${cv.email} | Website: ${cv.website || "https://favourdumkwu.com"}
        `.trim();
    } catch (error) {
        console.error("Error fetching CV data:", error);
    }

    // ==================== GITHUB CONTEXT ====================
    try {
        const githubUsername = "dumkwufavour";
        const [user, repos] = await Promise.all([
            fetchJSON(`https://api.github.com/users/${githubUsername}`),
            fetchJSON(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=8`)
        ]);

        const topRepos = repos
            .slice(0, 6)
            .map((repo: any) => 
                `• ${repo.name}: ${repo.description || "No description provided"} (${repo.language || "N/A"}) — ⭐ ${repo.stargazers_count}`
            )
            .join("\n");

        githubContext = `
GitHub Profile: @${githubUsername}
Followers: ${user.followers} | Public Repositories: ${user.public_repos}
Bio: ${user.bio || "No bio available"}

Recently Active Repositories:
${topRepos}
        `.trim();
    } catch (error) {
        console.error("Error fetching GitHub data:", error);
    }

    // ==================== PROJECTS CONTEXT ====================
    try {
        const projects = await fetchJSON(`${process.env.website_url}/projects.json`);

        const backendList = projects.backendProjects
            .map((p: any) => `• ${p.title}\n  ${p.description}${p.github ? ` (GitHub: ${p.github})` : ""}`)
            .join("\n\n");

        const frontendList = projects.frontendProjects
            .map((p: any) => `• ${p.title}\n  ${p.description}${p.website ? ` (Live: ${p.website})` : " (In Development)"}`)
            .join("\n\n");

        projectsContext = `
Notable Projects:

Backend & API Development:
${backendList || "No backend projects listed."}

Frontend & Full-Stack Projects:
${frontendList || "No frontend projects listed."}

Data Visualization & Dashboards:
Favour has built multiple interactive data dashboards. You can explore them here: https://favourdumkwu.com/data/dashboards

Many projects involve system integration, automation pipelines, and cloud deployment.
        `.trim();
    } catch (error) {
        console.error("Error fetching projects data:", error);
        
        // Graceful fallback
        projectsContext = `
Projects & Portfolios:
Favour has worked on various backend systems, full-stack applications, data pipelines, and interactive dashboards. 
Live examples and case studies are available on https://favourdumkwu.com
        `;
    }

    // ==================== FINAL COMBINED CONTEXT ====================
    return `
Favour Dumkwu is a versatile Software Engineer with a strong background in Mechatronics Engineering, Data Engineering, Backend Development, Cloud Infrastructure, Data Science and Systems Integration.

${cvContext}

${projectsContext}

${githubContext}

Additional Context:
- Based in Lagos, Nigeria
- Passionate about building reliable, scalable systems and turning complex data into actionable insights
- Strong believer in clean architecture, automation, and impactful technology solutions (especially in the African context)
    `.trim();
}