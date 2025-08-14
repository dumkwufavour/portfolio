/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://favourdumkwu.vercel.app",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  outDir: "./public",
  sourceDir: ".next",
  changefreq: "weekly",
  priority: 0.7,

  // Robots.txt rules
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/_next", // block Next.js build files
          "/api", // block API routes
          "/private", // block private pages
          "/secret", // block secret pages
        ],
      },
    ],
    additionalSitemaps: ["https://favourdumkwu.vercel.app/sitemap.xml"],
  },
};

module.exports = config;
