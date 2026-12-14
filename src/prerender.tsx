import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import App from "./App";
export { metadata, pages, sitemapUrls } from "./seo";

export function render(path: string) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
