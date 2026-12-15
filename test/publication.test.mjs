import test from "node:test";
import assert from "node:assert/strict";
import { validateArticles } from "../editorial.mjs";
import { canonicalPath } from "../app/canonical.mjs";
import { modificationTime, publicationTime, recentNews } from "../app/publication.mjs";
import data from "../data/data.json" with { type: "json" };
import history from "../data/article-category-history.json" with { type: "json" };

const story = {
  slug: "example-story",
  date: "2026-12-15",
  publishedAt: "2026-12-15T01:30:00+05:30",
  modifiedAt: "2026-12-16T02:00:00+05:30",
  editorial: { format: "feature", evidence: "data", contribution: "Compared prices across stores." },
};

test("news uses original publication instant across time zones", () => {
  assert.equal(publicationTime(story), story.publishedAt);
  assert.equal(modificationTime(story), story.modifiedAt);
  const end = Date.parse("2026-12-16T20:00:00Z");
  assert.deepEqual(recentNews([story], end), [story]);
  assert.deepEqual(recentNews([story], end + 1), []);
  assert.deepEqual(recentNews([story], Date.parse(story.publishedAt) - 1), []);
  assert.deepEqual(recentNews([{ date: story.date, slug: "unknown" }], end), []);
});

test("new stories require timestamps and editorial evidence", () => {
  validateArticles(data.articles);
  validateArticles([story]);
  for (const change of [
    { publishedAt: "2026-12-15T01:30:00" },
    { publishedAt: "2026-12-15" },
    { modifiedAt: "2026-12-14T19:59:59Z" },
    { editorial: undefined },
    { editorial: { format: "brief" } },
    { editorial: { format: "feature", evidence: "summary", contribution: "Reworded" } },
  ]) assert.throws(() => validateArticles([{ ...story, ...change }]));
  validateArticles([{ ...story, sources: [{ url: "https://example.org" }],
    editorial: { format: "brief", urgency: "The show was cancelled this morning." } }]);
});

test("canonical paths resolve directly and preserve assets", () => {
  for (const { category, slug } of data.articles) {
    const path = "/" + category + "/" + slug;
    assert.equal(canonicalPath(path), path);
    assert.equal(canonicalPath("/NEWS/" + slug.toUpperCase() + "/"), path);
    if (history[slug]) assert.equal(canonicalPath("/" + history[slug] + "/" + slug), path);
  }
  assert.equal(canonicalPath("/Celebrity/Isabela-Herrera-Wedding/Gallery/"),
    "/celebrity-style/weddings/isabela-herrera-wedding/gallery");
  assert.equal(canonicalPath("/author/Alice.webp"), "/author/Alice.webp");
  assert.equal(canonicalPath("/STYLE/"), "/beauty-and-style");
});
