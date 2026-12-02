import CelebrityStyleSection from "./component/CelebrityStyle";
import HomeGrid from "./component/HomeGrid";
import MustRead from "./component/MustRead";
import OscarsSection from "./component/OscarSection";
import data from "@/data/data.json";
import Latest from "./component/Latest";
import NewsletterModal from "./component/NewsLetterModal";

export async function generateMetadata() {
  const SITE_URL = "https://www.theglamgaze.com";

  const title = "GLAM GAZE | Latest Fashion, Style, Business News";
  const description =
    "Discover the latest trends in fashion, celebrity style, business and living. Stay updated with fresh stories and insights.";

  const image = `${SITE_URL}/glam_gaze.png`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,

    keywords: [
      "glam gaze",
      "the glam gaze",
      "fashion",
      "style",
      "fashion news",
      "celebrity style",
      "business trends",
      "culture",
      "lifestyle",
    ],

    alternates: {
      canonical: SITE_URL,
    },

    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: "GLAM GAZE",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "GLAM GAZE - Fashion & Lifestyle News",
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

export default function Home() {
  const sortedDate = [...data.articles].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const used = new Set();

  const getArticles = (filterFn, limit) => {
    const result = [];

    for (const article of sortedDate) {
      if (!used.has(article.slug) && filterFn(article)) {
        result.push(article);
        used.add(article.slug);
      }
      if (result.length === limit) break;
    }

    return result;
  };

  const homeGrid = getArticles(() => true, 7);
  const fashionStyle = getArticles(
    (a) => ["fashion", "style"].includes(a.category),
    4
  );
  const celebrity = getArticles((a) => a.category === "celebrity", 4);
  const trendingNow = getArticles(() => true, 6);
  const mustRead = getArticles(() => true, 3);
  const nextGen = getArticles((a) => a.category === "teen", 4);
  const businessSection = getArticles(
    (a) => a.category === "business",
    6
  );
  const cultureLiving = getArticles(
    (a) => ["culture", "living"].includes(a.category),
    4
  );
  const latestStories = sortedDate.slice(30, 39);

  // JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Glam Glaze",
    url: "https://www.theglamgaze.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.theglamgaze.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sortedDate.slice(0, 10).map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://www.theglamgaze.com/${article.category}/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <div className="px-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />


      {/* SEO INTRO */}
      <section className="sr-only mx-auto max-w-4xl py-10 text-center">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">
          Latest Fashion, Celebrity Style & Business News
        </h1>

        <p className="mt-4 text-base leading-7 text-slate-600">
          Stay ahead with <strong>GLAM GAZE</strong>, your go-to destination for the
          latest in fashion trends, celebrity style, business insights, and modern
          lifestyle. Explore curated stories covering runway highlights, industry
          movements, cultural shifts, and next-gen trends shaping the future.
        </p>
      </section>

      <HomeGrid articles={homeGrid} />

      <OscarsSection title={"FASHION & STYLE"} articles={fashionStyle} />

      <CelebrityStyleSection
        title={"CELEBRITY STYLE"}
        articles={celebrity}
      />

      <OscarsSection title={"TRENDING NOW"} articles={trendingNow} />

      <MustRead title={"MUST READ"} articles={mustRead} />

      <OscarsSection title={"NEXT GEN"} articles={nextGen} />

      <OscarsSection title={"BUSINESS & POWER"} articles={businessSection} />

      <OscarsSection title={"CULTURE & LIVING"} articles={cultureLiving} />

      <Latest articles={latestStories} />
      <NewsletterModal />

    </div>
  );
}