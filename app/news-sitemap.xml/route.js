import { publisher, SITE_URL, publicationTime, recentNews } from "@/app/publication.mjs";
import details from "../../data/data.json";

const PUBLICATION_LANGUAGE = "en";

// Escape special XML characters so titles don't break the feed
function escapeXml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const recentArticles = recentNews(details.articles);

  const urlEntries = recentArticles
    .map((article) => {
      const categorySlug = article.category.toLowerCase().replace(/\s+/g, "-");
      const loc = `${SITE_URL}/${categorySlug}/${article.slug}`;
      const pubDate = publicationTime(article);

      return `
  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(publisher.name)}</news:name>
        <news:language>${PUBLICATION_LANGUAGE}</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urlEntries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}