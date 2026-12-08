import officialSites from "@/data/official-sites.json";

const normalize = (value) =>
  value.replace(/&amp;/g, "&").replace(/['’]/g, "'").replace(/[\u2010-\u2011]/g, "-");
const escapeRegExp = (value) => value.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");

const sitesByMention = new Map(
  officialSites.flatMap(({ title, url, mentions = [title] }) =>
    mentions.map((mention) => [normalize(mention), { title, url }])
  )
);
const mentionPattern = [...sitesByMention.keys()]
  .sort((first, second) => second.length - first.length)
  .map(escapeRegExp)
  .join("|");
const siteMention = new RegExp(
  "(?<![\\p{L}\\p{N}])(?:" + mentionPattern + ")(?![\\p{L}\\p{N}])",
  "gu"
);

export function getArticleSites(article) {
  const text = Object.entries(article)
    .filter(([key]) => /^(title|excerpt|content_section_\d+|image\d*_source)$/.test(key))
    .map(([, value]) => value)
    .join(" ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ");

  const mentionedSites = [...normalize(text).matchAll(siteMention)].map(([mention]) =>
    sitesByMention.get(mention)
  );

  return [...(article.relatedSites ?? []), ...mentionedSites];
}
