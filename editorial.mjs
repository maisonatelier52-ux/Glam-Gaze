import archive from "./data/archive-publication.json" with { type: "json" };
import { publicationTime } from "./app/publication.mjs";

function timestamp(value) {
  return typeof value === "string" &&
    /^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value.slice(0, 10)).toISOString().startsWith(value.slice(0, 10));
}

export function validateArticles(articles) {
  const seen = new Set();
  for (const article of articles) {
    const { slug, date, modifiedAt, editorial } = article;
    const fail = message => { throw new Error(slug + ": " + message); };
    if (!/^[a-z0-9-]+$/.test(slug) || seen.has(slug)) fail("Expected a unique lowercase slug");
    seen.add(slug);
    const legacy = Object.hasOwn(archive, slug);
    const published = publicationTime(article);
    if (!(legacy && article.publishedAt === undefined && archive[slug] === null) &&
        (!timestamp(published) || published.slice(0, 10) !== date)) {
      fail("Provide publishedAt with time and UTC offset matching date");
    }
    if (modifiedAt !== undefined && (!timestamp(modifiedAt) || Date.parse(modifiedAt) < Date.parse(published))) {
      fail("Provide a valid modifiedAt with offset at or after publication");
    }
    if (legacy && !editorial) continue;
    const { format, evidence, contribution, urgency } = editorial ?? {};
    if (format === "brief") {
      if (typeof urgency !== "string" || !urgency.trim() ||
          !Array.isArray(article.sources) || !article.sources.some(source => /^https?:\/\//.test(source?.url)))
        fail("A brief requires sources and a reason it needs immediate coverage");
    } else if (format !== "feature" ||
        !["interview", "document", "expert", "data", "analysis"].includes(evidence) ||
        typeof contribution !== "string" || !contribution.trim()) {
      fail("Document the feature's original reporting or analysis in editorial");
    }
  }
}
