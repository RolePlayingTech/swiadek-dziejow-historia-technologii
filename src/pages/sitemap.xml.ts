import type { APIRoute } from "astro";
import { EPOCHS } from "../data/epochs";
import { BASE_PATH, SITE_ORIGIN } from "../data/ecosystem";

const LASTMOD = "2026-12-01";

export const GET: APIRoute = () => {
  const urls = [
    `${SITE_ORIGIN}${BASE_PATH}`,
    ...EPOCHS.map((ep) => `${SITE_ORIGIN}${BASE_PATH}/${ep.slug}`),
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((loc) => `  <url><loc>${loc}</loc><lastmod>${LASTMOD}</lastmod></url>`)
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
