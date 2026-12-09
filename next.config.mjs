import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { articles } = require("./data/data.json");
const categoryHistory = require("./data/article-category-history.json");
const categoryAliases = {
  "beauty-and-style": ["style"],
  "celebrity-style": ["celebrity", "actress"],
  "fashion-business": ["business"],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const articleRedirects = articles.flatMap(({ category, slug }) => {
      const previousCategory = categoryHistory[slug];
      if (!previousCategory || previousCategory === category) return [];

      return [previousCategory, ...(categoryAliases[previousCategory] ?? []), "news"].map((sourceCategory) => ({
        source: `/${sourceCategory}/${slug}`,
        destination: `/${category}/${slug}`,
        permanent: true,
      }));
    });

    return [
      ...articleRedirects,
      {
        source: "/:category/isabela-herrera-wedding/:path*",
        destination: "/celebrity-style/weddings/isabela-herrera-wedding/:path*",
        permanent: true,
      },
      {
        source: "/celebrity-wedding/:path*",
        destination: "/celebrity-style/weddings/:path*",
        permanent: true,
      },
      {
        source: "/celebrity/:path*",
        destination: "/celebrity-style/:path*",
        permanent: true,
      },
      {
        source: "/style/:path*",
        destination: "/beauty-and-style/:path*",
        permanent: true,
      },
      {
        source: "/teen/:path*",
        destination: "/culture/youth-culture/:path*",
        permanent: true,
      },
      {
        source: "/youth-culture/:path*",
        destination: "/culture/youth-culture/:path*",
        permanent: true,
      },
      {
        source: "/business/:path*",
        destination: "/fashion-business/:path*",
        permanent: true,
      },
      {
        source: "/actress/:path*",
        destination: "/celebrity-style/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
