import { existsSync, readFileSync } from "node:fs";
import { publicationTime, modificationTime, recentNews } from "./app/publication.mjs";

const { articles, authors } = JSON.parse(readFileSync("data/data.json", "utf8"));
const findings = new Map();
const times = new Map();
const slugs = new Set();

function report(issue, item) {
  if (!findings.has(issue)) findings.set(issue, []);
  findings.get(issue).push(item);
}

for (const article of articles) {
  const { slug, sources = [], authorId, editorial } = article;
  if (slugs.has(slug)) report("Duplicate slug", slug);
  slugs.add(slug);
  if (!authors.some(author => String(author.id) === String(authorId))) report("Missing author", slug);
  const published = publicationTime(article);
  const modified = modificationTime(article);
  if (!Number.isFinite(Date.parse(published)) || !Number.isFinite(Date.parse(modified)) ||
      Date.parse(modified) < Date.parse(published)) report("Invalid dates", slug);
  if (published?.includes("T")) {
    const instant = Date.parse(published);
    if (!times.has(instant)) times.set(instant, []);
    times.get(instant).push(slug);
  }
  const body = Object.entries(article).filter(([key]) => key.startsWith("content_section_"))
    .map(([, value]) => value).join(" ");
  if (!sources.length && !/href=["']https?:/i.test(body)) report("Review sourcing", slug);
  const urls = new Set();
  for (const { title, url } of sources) {
    if (!title?.trim() || !URL.canParse(url) || !/^https?:\/\//.test(url)) report("Invalid citation", slug);
    if (urls.has(url)) report("Repeated citation", slug);
    urls.add(url);
  }
  for (const [key, file] of Object.entries(article)) {
    if (!/^image\d*$/.test(key) || !file) continue;
    if (!existsSync("public" + file)) report("Missing asset", slug + file);
    if (!article[key + "_source"]?.trim()) report("Review image credit", slug + file);
    if (!article[key + "_license"]) report("Verify image rights", slug + file);
  }
  if (editorial?.commercialRelationship && !article.disclosure?.trim()) report("Missing commercial disclosure", slug);
}
console.log(articles.length, "articles checked");
for (const [instant, group] of times) {
  if (group.length > 1 && Number.isFinite(instant)) {
    for (const slug of group) report("Shared publication time", new Date(instant).toISOString() + " " + slug);
  }
}
for (const [issue, rows] of findings) {
  console.log(issue, rows.length);
  if (process.argv.includes("--details")) console.log(rows.join("\n"));
}
console.log("News sitemap candidates", recentNews(articles).length);
