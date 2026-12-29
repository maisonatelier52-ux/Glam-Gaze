import { publisher, SITE_URL, publicationTime, modificationTime, timeLabel, imageVariants } from "@/app/publication.mjs";
import { notFound, permanentRedirect } from "next/navigation";
import { getCategoryLabel, getParentCategory, subcategories } from "@/app/category-labels";
import CategoryPage, { generateMetadata as generateCategoryMetadata } from "../page";
import Image from "next/image";
import data from "@/data/data.json";
import { getArticleSites } from "@/app/article-sites";
import AuthorBox from "@/app/component/AuthorBox";
import ArticleReferences from "@/app/component/ArticleReferences";
import NewsletterSection from "@/app/component/NewsLetter";
import ReadMoreSection from "@/app/component/ReadMore";
import Link from "next/link";
import MoreFromCategory from "@/app/component/MoreFromCategory";

export async function generateMetadata({ params }) {
  const { category, slug } = await params;

  const subcategory = `${category}/${slug}`;
  if (Object.hasOwn(subcategories, subcategory)) {
    return generateCategoryMetadata({ params: { category: subcategory } });
  }

  const article = data.articles.find((a) => a.slug === slug);

  const isValid =
    article &&
    (category.toLowerCase() === "news" ||
      article.category.toLowerCase() === category.toLowerCase());

  if (!isValid) {
    return {
      title: "Article Not Found",
    };
  }

  const author = data.authors.find((a) => a.id === article.authorId);

  const imageUrl = imageVariants(slug)[0];

  return {
    metadataBase: new URL(SITE_URL),

    title: article.title,
    description: article.excerpt,

    alternates: {
      canonical: `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}/${slug}`,
    },

    keywords: [
      getCategoryLabel(article.category),
      `${getCategoryLabel(article.category)} news`,
      `${getCategoryLabel(article.category)} trends`,
      "latest news",
    ],

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}/${slug}`,
      type: "article",
      siteName: "GLAM GAZE",
      locale: "en_US",
      publishedTime: publicationTime(article),
      authors: [author?.name || "Unknown"],
      modifiedTime: modificationTime(article),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: article.imageAlt || article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { category, slug } = await params;

  const subcategory = `${category}/${slug}`;
  if (Object.hasOwn(subcategories, subcategory)) {
    return <CategoryPage params={{ category: subcategory }} />;
  }

  const article = data.articles.find((a) => a.slug === slug);

  const isValid =
    article &&
    (category.toLowerCase() === "news" ||
      article.category.toLowerCase() === category.toLowerCase());

  if (!isValid) {
    return notFound();
  }

  const normalizedCategory = article.category
    .toLowerCase()
    .replace(/\s+/g, "-");

  if (category !== normalizedCategory) {
    permanentRedirect(`/${normalizedCategory}/${slug}`);
  }

  // Now safe to access author
  const author = data.authors.find((a) => a.id === article.authorId);

  const imageUrl = `${SITE_URL}${article.image}`;
  const parentCategory = getParentCategory(normalizedCategory);
  const spotlight = article.layout === "spotlight";
  const hero = (
    <figure className={spotlight ? "w-full" : "w-full mb-6 sm:mb-8"}>
      <Image
        src={article.image}
        alt={article.imageAlt || article.title}
        width={article.imageWidth || 1200}
        height={article.imageHeight || 700}
        sizes={spotlight ? "(min-width: 1024px) 50vw, 100vw" : "(max-width: 1023px) calc(100vw - 32px), 768px"}
        loading="eager"
        fetchPriority="high"
        className="w-full h-auto object-contain"
      />
      {article.image_source && (
        <figcaption className="mt-2 text-right font-sans text-xs text-gray-600">
          Image credit: {article.image_source}
        </figcaption>
      )}
    </figure>
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": article.editorial?.format === "feature" ? "Article" : "NewsArticle",

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}/${article.slug}`,
    },

    headline: article.title,
    citation: article.sources?.map(source => source.url),
    description: article.excerpt,

    image: [...imageVariants(slug), imageUrl],

    datePublished: publicationTime(article),
    dateModified: modificationTime(article),

    inLanguage: "en",

    author: {
      "@type": "Person",
      name: author?.name || "Unknown",
      url: `${SITE_URL}/author/${author?.slug}`,
    },

    publisher,

    articleSection: getCategoryLabel(article.category),
  };

  const breadcrumbs = {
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
        name: getCategoryLabel(article.category),
        item: `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}`,
      },
      {
        "@type": "ListItem",
        position: parentCategory ? 4 : 3,
        name: article.title,
        item: `${SITE_URL}/${article.category.toLowerCase().replace(/\s+/g, "-")}/${article.slug}`,
      },
    ],
  };

  return (
    <>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
  
      <section className={`px-4 sm:px-6 lg:px-8 py-8 ${spotlight ? "mx-auto max-w-7xl" : ""}`}>

        {/* HEADER */}
        <header className={spotlight ? "mb-8 grid items-center gap-4 border-b border-gray-300 pb-6 lg:grid-cols-2 lg:gap-12 lg:mb-12" : ""}>
        <div className={spotlight ? "text-center" : "text-left"}>

          <p className="text-xs uppercase tracking-[2px] text-gray-500 mb-3">
            {getCategoryLabel(article.category)}
          </p>

          <h1 className={spotlight ? "text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl" : "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold leading-tight mb-4"}>
            {article.title}
          </h1>
          {spotlight && (
            <p className="mx-auto my-6 max-w-lg text-pretty font-serif text-lg italic leading-relaxed text-gray-700 sm:text-xl">
              {article.dek}
            </p>
          )}

          <Link href={`/author/${author?.slug}`} title={`View ${author?.name || "Unknown"}`}>
            <p className="text-xs sm:text-sm text-black uppercase tracking-wide">
              BY {author?.name || "Unknown"}
            </p>
          </Link>
          

          <p className="text-xs text-gray-600 mb-6 uppercase tracking-wide">
            Published <time dateTime={publicationTime(article)}>{timeLabel(publicationTime(article))}</time>
            {article.modifiedAt && (
              <> &middot; Updated <time dateTime={article.modifiedAt}>{timeLabel(article.modifiedAt)}</time></>
            )}
          </p>
        </div>
        {spotlight && hero}
        </header>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          {/* ARTICLE */}
          <article className="lg:col-span-2 max-w-3xl mx-auto lg:mx-0">

            {/* HERO IMAGE */}
            {article.disclosure && <p className="mb-5 text-sm font-medium">{article.disclosure}</p>}
            {!spotlight && hero}

            {/* CONTENT SECTIONS */}
            <div className={spotlight ? `
              font-serif text-lg leading-relaxed sm:text-xl sm:leading-relaxed
              [&_a]:underline [&_a]:decoration-gray-400 [&_a]:underline-offset-4 hover:[&_a]:decoration-black
              [&_blockquote]:my-8 [&_blockquote]:border-y [&_blockquote]:border-gray-300
              [&_blockquote]:py-6 [&_blockquote]:text-center [&_blockquote]:text-balance
              [&_blockquote]:text-2xl [&_blockquote]:italic sm:[&_blockquote]:text-3xl
              [&>div:first-child_p:first-child]:first-letter:float-left
              [&>div:first-child_p:first-child]:first-letter:mr-2
              [&>div:first-child_p:first-child]:first-letter:text-6xl
            ` : "prose max-w-none text-base sm:text-lg"}>

              {[1, 2, 3, 4, 5, 6].map((num) => {
                const section = article[`content_section_${num}`];
                const image = article[`image${num}`];
                const source = article[`image${num}_source`];

                return (
                  <div key={num} className="max-w-3xl px-0 sm:px-5">
                    
                    {/* SECTION */}
                    {section?.trim() && (
                      <div
                        className={`${spotlight ? "" : "prose max-w-none text-base sm:text-lg"}

                          [&_h1]:pt-6 [&_h1]:pb-3 
                          [&_h2]:pt-5 [&_h2]:pb-2 
                          [&_h3]:pt-4 [&_h3]:pb-2
                          [&_h4]:pt-3 [&_h4]:pb-1

                          [&_h2]:font-bold [&_h2]:text-xl sm:[&_h2]:text-2xl
                          [&_h3]:font-bold [&_h3]:text-lg sm:[&_h3]:text-xl
                          [&_h4]:font-bold [&_h4]:text-base

                          [&_p]:pt-3 [&_p]:pb-2

                          [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-4
                          [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-4
                          [&_li]:my-2 [&_li]:leading-relaxed

                          [&_u]:underline [&_u]:underline-offset-2
                        `}
                        dangerouslySetInnerHTML={{ __html: section }}
                      />
                    )}

                    {/* IMAGE */}
                    {image?.trim() && (
                      <div className="w-full my-6">
                        <Image
                          src={image}
                          alt={`Article image ${num}`}
                          width={1000}
                          height={600}
                          className="w-full h-auto object-contain"
                        />

                        {source && (
                          <p className="text-xs text-gray-500 mt-2">
                            Credits: {source}
                          </p>
                        )}
                      </div>
                    )}

                  </div>
                );
              })}

            </div>

            <ArticleReferences sources={article.sources} relatedSites={getArticleSites(article)} />

            {/* AUTHOR BOX */}
            <AuthorBox author={author} />

          </article>
          
          <MoreFromCategory currentArticle={article} />

        </div>

        {/* EXTRA SECTIONS */}
        <NewsletterSection />

        <div className="mt-12 sm:mt-16">
          <ReadMoreSection currentArticle={article} />
        </div>

      </section>
    </>
  );
}
