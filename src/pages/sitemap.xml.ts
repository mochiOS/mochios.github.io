import type { APIRoute } from "astro";
import { slugs } from "../support";

// Each static Astro page is a separate URL, including English translations.
const pages = Object.keys(import.meta.glob(["./**/*.astro", "!./404.astro", "!./500.astro"]))
    .filter(page => !page.includes("["))
    .map(page => page.slice(1).replace(/\.astro$/, "").replace(/\/index$/, "") + "/");
for (const base of ["/support/", "/en/support/"]) {
    for (const slug of slugs) pages.push(base + (slug ? slug + "/" : ""));
}

export const GET: APIRoute = ({ site }) => {
    const urls = pages.sort().map(path => {
        return `  <url><loc>${new URL(path, site).href}</loc></url>`;
    });
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
