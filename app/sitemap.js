import { modificationTime, profilePublishedAt, SITE_URL } from "@/app/publication.mjs";
import details from "../data/data.json";
import { getParentCategory } from "./category-labels";

function getLatestArticleDate(articles) {
  return articles.map(modificationTime).reduce((latest, value) =>
    !latest || Date.parse(value) > Date.parse(latest) ? value : latest, undefined);
}

export default function sitemap() {
  const staticPages = [
    {
      url: SITE_URL,
      lastModified: getLatestArticleDate(details.articles),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/people/isabela-herrera-velutini`,
      lastModified: profilePublishedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/celebrity-style/weddings/isabela-herrera-wedding/gallery`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/our-team`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/editorial-policy`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/corrections-policy`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/source-methodology`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ownership-and-funding`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/advertising-policy`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/right-of-reply`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/legal`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const categories = [
    ...new Set(details.articles.flatMap(({ category }) => [category, getParentCategory(category)]).filter(Boolean)),
  ];

  const categoryPages = categories.map((category) => {
    const categoryArticles = details.articles.filter(
      (article) => article.category === category || getParentCategory(article.category) === category
    );

    return {
      url: `${SITE_URL}/${category.toLowerCase().replace(/\s+/g, "-")}`,
      lastModified: getLatestArticleDate(categoryArticles),
      changeFrequency: "daily",
      priority: 0.7,
    };
  });

  const authorPages = details.authors.map((author) => {
    const authorArticles = details.articles.filter(
      (article) => String(article.authorId) === String(author.id)
    );

    return {
      url: `${SITE_URL}/author/${
        author.slug ||
        author.name.toLowerCase().replace(/\s+/g, "-")
      }`,
      lastModified: getLatestArticleDate(authorArticles),
      changeFrequency: "weekly",
      priority: 0.6,
    };
  });

  const articlePages = details.articles.map((article) => ({
    url: `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}/${article.slug}`,
    lastModified: modificationTime(article),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...authorPages,
    ...articlePages,
  ];
}
