import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryLabel, getChildCategories, getParentCategory, subcategories } from "@/app/category-labels";
import CelebrityStyleSection from "../component/CelebrityStyle";
import HomeGridCategory from "../component/HomeGridCategory";
import ReadMore from "../component/Latest";
import data from "@/data/data.json";

const SITE_URL = "https://www.theglamgaze.com";

const validCategories = [
  "fashion",
  "beauty-and-style",
  "fashion-business",
  "celebrity-style",
  "culture",
  "living",
  ...Object.keys(subcategories),
];

const categoryDescriptions = {
  fashion:
    "Discover the latest fashion news, runway trends, designer collections, celebrity style and industry updates from Glam Gaze.",

  "beauty-and-style":
    "Discover beauty and style trends, from makeup and hair inspiration to celebrity looks and everyday outfit ideas.",

  "fashion-business":
    "Follow the latest fashion, beauty and lifestyle business news, brand developments and industry updates.",

  "celebrity-style":
    "Explore celebrity fashion, red carpet and beauty looks, and wedding style.",

  culture:
    "Discover culture news, celebrity stories, fashion, entertainment and trends shaping contemporary culture.",

  living:
    "Explore lifestyle, luxury, travel, beauty, wellness and living trends from Glam Gaze.",
};

// Metadata
export async function generateMetadata({ params }) {
  const { category } = await params;

  const normalizedCategory = category.toLowerCase();

  if (!validCategories.includes(normalizedCategory)) {
    return {};
  }

  const categoryName = getCategoryLabel(normalizedCategory);
  const description = subcategories[normalizedCategory]?.description ?? categoryDescriptions[normalizedCategory];
  const canonicalUrl = `${SITE_URL}/${normalizedCategory}`;
  const image = `${SITE_URL}/glam_gaze.png`;

  const title =
    normalizedCategory === "celebrity-style/weddings"
      ? "Celebrity Wedding News, Trends & Updates | Glam Gaze"
      : `${categoryName} News, Trends & Updates | Glam Gaze`;

  return {
    metadataBase: new URL(SITE_URL),

    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "GLAM GAZE",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${categoryName} news, trends and updates`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Category({ params }) {
  const { category } = await params;

  const normalizedCategory = category.toLowerCase();

  if (!validCategories.includes(normalizedCategory)) {
    return notFound();
  }

  const categoryName = getCategoryLabel(normalizedCategory);
  const description = subcategories[normalizedCategory]?.description ?? categoryDescriptions[normalizedCategory];
  const canonicalUrl = `${SITE_URL}/${normalizedCategory}`;

  const isWeddings = normalizedCategory === "celebrity-style/weddings";
  const parentCategory = getParentCategory(normalizedCategory);
  const childCategories = getChildCategories(normalizedCategory);

  const filteredArticles = data.articles
    .filter(
      (article) =>
        article.category.toLowerCase() === normalizedCategory ||
        getParentCategory(article.category.toLowerCase()) === normalizedCategory
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  let articles;
  let celebrity;
  let latest;

  if (isWeddings) {
    const PINNED_SLUG = "isabela-herrera-wedding";

    const pinnedArticle = filteredArticles.find(
      (article) => article.slug === PINNED_SLUG
    );

    const remaining = filteredArticles.filter(
      (article) => article.slug !== PINNED_SLUG
    );

    articles = pinnedArticle
      ? [...remaining.slice(0, 4), pinnedArticle]
      : remaining.slice(0, 5);

    celebrity = remaining.slice(4, 8);
    latest = remaining.slice(8);
  } else {
    articles = filteredArticles.slice(0, 5);
    celebrity = filteredArticles.slice(5, 9);
    latest = filteredArticles.slice(9);
  }

  const listedArticles = [
    ...articles,
    ...celebrity,
    ...latest,
  ].slice(0, 15);

  const collectionPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#webpage`,
    name: `${categoryName} News`,
    description,
    url: canonicalUrl,

    mainEntity: {
      "@type": "ItemList",
      numberOfItems: listedArticles.length,

      itemListElement: listedArticles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.title,
        url: `${SITE_URL}/${article.category}/${article.slug}`,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      ...(parentCategory
        ? [{ "@type": "ListItem", position: 2, name: getCategoryLabel(parentCategory), item: `${SITE_URL}/${parentCategory}` }]
        : []),
      {
        "@type": "ListItem",
        position: parentCategory ? 3 : 2,
        name: categoryName,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* CollectionPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionPageJsonLd),
        }}
      />

      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      {/* HEADING */}
      <div className="text-center py-6 mb-10 mt-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide">
          {isWeddings ? (
            <>
              Celebrity Wedding News, Trends & Latest Updates
            </>
          ) : (
            <>
              <span className="uppercase">{categoryName}</span>{" "}
              - News, Trends & Latest Updates
            </>
          )}
        </h1>

        <p className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base mt-3">
          {description}
        </p>
        {childCategories.length > 0 && (
          <nav aria-label={`${categoryName} subcategories`} className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {childCategories.map((path) => (
              <Link key={path} href={`/${path}`} className="text-sm font-medium underline underline-offset-4">
                {getCategoryLabel(path)}
              </Link>
            ))}
          </nav>
        )}
        {parentCategory && (
          <Link href={`/${parentCategory}`} className="mt-4 inline-block text-sm font-medium underline underline-offset-4">
            {getCategoryLabel(parentCategory)}
          </Link>
        )}
      </div>

      {articles.length >= 5 && <HomeGridCategory articles={articles} />}
      {articles.length < 5 && <CelebrityStyleSection title="LATEST STORIES" articles={articles} />}
      {celebrity.length > 0 && <CelebrityStyleSection title="LATEST STORIES" articles={celebrity} />}
      {latest.length > 0 && <ReadMore articles={latest} />}
    </div>
  );
}
