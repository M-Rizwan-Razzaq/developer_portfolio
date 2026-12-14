import { articles, articlePath } from "./articles";
const site = "https://rizwanrazzaq.vercel.app";
export const pages = [
  ["/", "Muhammad Rizwan | Full-Stack Software Engineer in Lahore", "Hire Muhammad Rizwan, a full-stack developer in Lahore, Pakistan, for SaaS platforms, web apps and APIs built with React, Angular, Node.js and NestJS."],
  ["/about", "Muhammad Rizwan | Software Engineering Experience & Skills", "See how Muhammad Rizwan went from building responsive websites to developing payroll systems and SaaS applications with Angular, NestJS and PostgreSQL."],
  ["/projects", "SaaS, Web & Mobile App Projects | Muhammad Rizwan", "Explore StaffOS payroll software, Spotium sales intelligence and DevKitly developer tools. See the features and technology behind each project."],
  ["/services", "Full-Stack Web & Mobile Development Services | Muhammad Rizwan", "Hire Muhammad Rizwan for white-label agency work or contract development, from React dashboards and Node.js APIs to cross-platform mobile apps."],
  ["/blog", "Node.js & React Development Blog | Muhammad Rizwan", "Read practical guides to React optimistic UI, Angular dashboards, Node.js streams, PostgreSQL indexes and OpenAI Structured Outputs."],
  ["/testimonials", "Software Development Client Reviews | Muhammad Rizwan", "Read what clients and collaborators say about working with Muhammad Rizwan on software projects, from communication to code quality and delivery."],
  ["/contact", "Hire Muhammad Rizwan | Full-Stack Developer in Pakistan", "Contact Muhammad Rizwan in Lahore about a web or mobile project, a white-label agency partnership or a full-time software engineering position."],
  ...articles.map(post => [articlePath(post), post.title + " | Muhammad Rizwan", post.excerpt]),
];

export function breadcrumbs(pathname: string) {
  const path = pathname.replace(/\/+$/, "");
  const trail = [{ name: "Home", path: "/" }];
  const post = articles.find(item => articlePath(item) === path);
  if (post) trail.push({ name: "Blog", path: "/blog" });
  if (path) trail.push({ path, name: post?.title ?? path[1].toUpperCase() + path.slice(2) });
  return trail;
}

const person = {
  "@type": "Person", "@id": site + "/#rizwan", name: "Muhammad Rizwan",
  jobTitle: "Full-Stack Software Engineer", url: site + "/", image: site + "/rizwan.png",
  sameAs: ["https://www.linkedin.com/in/muhammadrizwan-861201285/", "https://github.com/M-Rizwan-Razzaq"],
};

export function metadata(pathname: string) {
  const page = pages.find(([path]) => path === (pathname.replace(/\/+$/, "") || "/"));
  if (!page) return '<title data-seo>Page Not Found | Muhammad Rizwan</title><meta data-seo name="robots" content="noindex">';
  const [path, title, description] = page;
  const url = site + path;
  const post = articles.find(item => articlePath(item) === path);
  const schema = {
    "@context": "https://schema.org",
    "@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
    name: title, description, url, author: person,
    breadcrumb: path === "/" ? undefined : {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs(path).map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: site + path,
      })),
    },
    mainEntity: post && {
      "@type": "BlogPosting", headline: post.title, description, url,
      author: person, datePublished: "2026-12-15", articleSection: post.tag,
    },
    isPartOf: { "@type": "WebSite", "@id": site + "/#website", name: person.name, url: site + "/" },
  };
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  return `<title data-seo>${escape(title)}</title>
    <meta data-seo name="description" content="${escape(description)}">
    <link data-seo rel="canonical" href="${url}">
    <meta data-seo property="og:type" content="${post ? "article" : "website"}">
    <meta data-seo property="og:url" content="${url}">
    <meta data-seo property="og:title" content="${escape(title)}">
    <meta data-seo property="og:description" content="${escape(description)}">
    <meta data-seo name="twitter:title" content="${escape(title)}">
    <meta data-seo name="twitter:description" content="${escape(description)}">
    <script data-seo type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
}

export const sitemapUrls = pages.map(([path]) => site + path);
