import { mkdir, readFile, writeFile } from "node:fs/promises";

const site = "https://rizwanrazzaq.vercel.app";
const pages = [
  ["/", "Muhammad Rizwan | Full-Stack Software Engineer", "Muhammad Rizwan is a full-stack software engineer in Lahore, Pakistan, building SaaS, web, and mobile applications with Angular, React, Node.js, and NestJS."],
  ["/about", "About Muhammad Rizwan | Experience & Skills", "Explore Muhammad Rizwan’s software engineering experience, education, and technical skills across frontend, backend, databases, and mobile development."],
  ["/projects", "Projects | Muhammad Rizwan", "Explore Muhammad Rizwan’s work on workforce and payroll SaaS, B2B sales intelligence, e-commerce, and developer tools."],
  ["/services", "Software Development Services | Muhammad Rizwan", "Explore white-label and contract development services for SaaS, web, mobile, and API projects. Muhammad Rizwan is also open to full-time engineering roles."],
  ["/blog", "Software Engineering Blog | Muhammad Rizwan", "Read Muhammad Rizwan’s articles on full-stack development, Node.js APIs, and modern web engineering."],
  ["/testimonials", "Testimonials | Muhammad Rizwan", "Read testimonials from clients and collaborators about Muhammad Rizwan’s development work."],
  ["/contact", "Contact Muhammad Rizwan | Projects & Hiring", "Contact Muhammad Rizwan about white-label partnerships, contract development projects, or full-time software engineering roles."],
];

const template = await readFile("dist/index.html", "utf8");

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

await Promise.all(pages.map(async ([path, title, description]) => {
  const url = new URL(path, site).href;
  const profile = path === "/" ? `
    <script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Muhammad Rizwan",
      url,
      author: {
        "@type": "Person",
        image: `${site}/rizwan.png`,
        name: "Muhammad Rizwan",
        jobTitle: "Full-Stack Software Engineer",
        url,
        sameAs: [
          "https://www.linkedin.com/in/muhammadrizwan-861201285/",
          "https://github.com/M-Rizwan-Razzaq",
        ],
      },
    })}</script>` : "";

  const html = template.replace("<!-- Page metadata -->", `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />${profile}`);

  const directory = path === "/" ? "dist" : `dist${path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, html);
}));

await writeFile("dist/404.html", template.replace("<!-- Page metadata -->", '<title>Page Not Found | Muhammad Rizwan</title>\n    <meta name="robots" content="noindex" />'));

const urls = pages.map(([path]) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
