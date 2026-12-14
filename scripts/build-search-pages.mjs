import { mkdir, mkdtemp, rm, readFile, writeFile } from "node:fs/promises";
import { build } from "vite";

const template = await readFile("dist/index.html", "utf8");
const outDir = await mkdtemp("node_modules/.prerender-");
try {
  await build({
    publicDir: false,
    build: { ssr: "src/prerender.tsx", outDir, rollupOptions: { output: { entryFileNames: "render.mjs" } } },
  });
  const { pages, metadata, render, sitemapUrls } = await import(`../${outDir}/render.mjs`);
  for (const [path] of [...pages, ["/404"]]) {
    const body = render(path);
    if (body.match(/<h1\b/g)?.length !== 1) throw new Error(`Expected one h1 on ${path}`);
    const html = template.replace("<!-- Page metadata -->", () => metadata(path))
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const file = path === "/404" ? "dist/404.html" : `dist${path.replace(/\/$/, "")}/index.html`;
    await mkdir(file.slice(0, file.lastIndexOf("/")), { recursive: true });
    await writeFile(file, html);
  }
  const urls = sitemapUrls.map(url => `  <url><loc>${url}</loc></url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
} finally {
  await rm(outDir, { recursive: true });
}
