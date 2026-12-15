import history from "../data/article-category-history.json" with { type: "json" };
import data from "../data/data.json" with { type: "json" };

const aliases = new Map(Object.entries({
  "celebrity-wedding": "celebrity-style/weddings",
  celebrity: "celebrity-style",
  actress: "celebrity-style",
  style: "beauty-and-style",
  business: "fashion-business",
  teen: "culture/youth-culture",
  "youth-culture": "culture/youth-culture",
}));
const categories = new Map(data.articles.map(({ slug, category }) => [slug, category]));

export function canonicalPath(path) {
  // Preserve case-sensitive public filenames and internal endpoints.
  if (/^\/(?:api|_next)(?:\/|$)/.test(path) ||
      (/\.[^/]+$/.test(path) && !/^\/(?:news-sitemap\.xml|sitemap\.xml|robots\.txt)$/i.test(path))) return path;

  const parts = path.toLowerCase().replace(/\/+$/, "").slice(1).split("/");
  if (parts[1] === "isabela-herrera-wedding") {
    parts[0] = "celebrity-style/weddings";
  } else {
    parts[0] = aliases.get(parts[0]) ?? parts[0];
  }
  const slug = parts.at(-1);
  const category = categories.get(slug);
  const prefix = parts.slice(0, -1).join("/");
  if (category && (prefix === "news" || prefix === history[slug])) {
    return "/" + category + "/" + slug;
  }
  return "/" + parts.join("/");
}
